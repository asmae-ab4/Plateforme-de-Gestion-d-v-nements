import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { EventService, Event } from '../../../services/event.service';
import { CartService } from '../../../services/cart.service';
import { CartUIService } from '../../../services/cart-ui.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-events-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container">
      <div class="events-header">
        <h1 class="page-title">
          <span class="title-icon">🎉</span>
          Événements Disponibles
        </h1>
        <p class="page-subtitle">Découvrez nos événements exclusifs et réservez vos places maintenant</p>
      </div>
      
      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Chargement des événements...</p>
      </div>

      <div *ngIf="error" class="alert alert-error">{{ error }}</div>

      <div class="events-grid" *ngIf="!loading && events.length > 0">
        <div class="event-card" *ngFor="let event of events; let i = index" 
             [style.animation-delay]="i * 0.1 + 's'">
          <div class="event-card-header">
            <div class="event-image">
              <span class="event-initial">{{ event.title.charAt(0).toUpperCase() }}</span>
            </div>
            <div class="event-badge" *ngIf="event.availableTickets! > 0">
              {{ event.availableTickets }} places
            </div>
          </div>
          
          <div class="event-card-body">
            <h3 class="event-title">{{ event.title }}</h3>
            <p class="event-description">{{ event.description }}</p>
            
            <div class="event-details">
              <div class="detail-item">
                <span class="detail-icon">📍</span>
                <span class="detail-text">{{ event.location }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-icon">📅</span>
                <span class="detail-text">{{ formatDate(event.startDate) }}</span>
              </div>
              <div class="detail-item price">
                <span class="detail-icon">💰</span>
                <span class="detail-text highlight">{{ event.price }}€</span>
              </div>
          </div>

            <div *ngIf="authService.isAuthenticated() && event.availableTickets! > 0" class="event-actions">
              <div class="quantity-selector">
                <button class="qty-btn minus" 
                        (click)="decreaseQuantity(event.id!)"
                        [disabled]="!getQuantity(event.id!) || getQuantity(event.id!) <= 1">−</button>
              <input
                type="number"
                  class="qty-input"
                  [value]="getQuantity(event.id!) || ''"
                min="1"
                max="4"
                [max]="Math.min(4, event.availableTickets!)"
                  (input)="onQuantityChange(event.id!, $event)"
                  placeholder="0"
              />
                <button class="qty-btn plus"
                        (click)="increaseQuantity(event.id!)"
                        [disabled]="getQuantity(event.id!) >= Math.min(4, event.availableTickets!)">+</button>
            </div>
            <button
                class="btn-add-cart"
                (click)="addToCart(event)"
                [disabled]="!getQuantity(event.id!) || getQuantity(event.id!) < 1"
                [class.added]="isInCart(event.id!)"
              >
                <span *ngIf="!isInCart(event.id!)">🛒 Ajouter au panier</span>
                <span *ngIf="isInCart(event.id!)">✓ Dans le panier</span>
            </button>
          </div>
          </div>
        </div>
      </div>

      <div *ngIf="!loading && events.length === 0" class="empty-state">
        <div class="empty-icon">🎭</div>
        <h2>Aucun événement disponible</h2>
        <p>Revenez bientôt pour découvrir nos nouveaux événements !</p>
      </div>
    </div>
  `,
  styles: [`
    .events-header {
      text-align: center;
      margin-bottom: 48px;
      animation: fadeInDown 0.6s ease-out;
    }

    .page-title {
      font-size: 3rem;
      font-weight: 700;
      color: white;
      margin-bottom: 16px;
      text-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
    }

    .title-icon {
      font-size: 3.5rem;
      animation: bounce 2s infinite;
    }

    .page-subtitle {
      font-size: 1.25rem;
      color: rgba(255, 255, 255, 0.9);
      font-weight: 300;
    }

    .events-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 32px;
      margin-bottom: 48px;
    }

    .event-card {
      background: white;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      animation: fadeInUp 0.6s ease-out both;
      position: relative;
    }

    .event-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
    }

    .event-card-header {
      position: relative;
      height: 200px;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .event-image {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .event-initial {
      font-size: 5rem;
      font-weight: 700;
      color: white;
      opacity: 0.3;
      text-transform: uppercase;
    }

    .event-badge {
      position: absolute;
      top: 16px;
      right: 16px;
      background: rgba(255, 255, 255, 0.95);
      color: #6366f1;
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 600;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .event-card-body {
      padding: 24px;
    }

    .event-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: #111827;
      margin-bottom: 12px;
      line-height: 1.3;
    }

    .event-description {
      color: #6b7280;
      margin-bottom: 20px;
      line-height: 1.6;
      min-height: 48px;
    }

    .event-details {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 24px;
      padding: 16px;
      background: #f9fafb;
      border-radius: 12px;
    }

    .detail-item {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 14px;
    }

    .detail-item.price {
      font-size: 18px;
      font-weight: 600;
      padding-top: 8px;
      border-top: 2px solid #e5e7eb;
    }

    .detail-icon {
      font-size: 18px;
      flex-shrink: 0;
    }

    .detail-text {
      color: #374151;
    }

    .highlight {
      color: #6366f1;
      font-size: 20px;
    }

    .event-actions {
      display: flex;
      gap: 12px;
    }

    .quantity-selector {
      display: flex;
      align-items: center;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      overflow: hidden;
      background: white;
    }

    .qty-btn {
      width: 40px;
      height: 48px;
      border: none;
      background: #f9fafb;
      color: #374151;
      font-size: 20px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .qty-btn:hover:not(:disabled) {
      background: #6366f1;
      color: white;
    }

    .qty-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .qty-input {
      width: 60px;
      height: 48px;
      border: none;
      text-align: center;
      font-size: 16px;
      font-weight: 600;
      color: #111827;
      background: white;
    }

    .qty-input:focus {
      outline: none;
    }

    .btn-add-cart {
      flex: 1;
      height: 48px;
      border: none;
      border-radius: 12px;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .btn-add-cart:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
    }

    .btn-add-cart:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn-add-cart.added {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    }

    .empty-state {
      text-align: center;
      padding: 80px 20px;
      background: white;
      border-radius: 20px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .empty-icon {
      font-size: 5rem;
      margin-bottom: 24px;
      opacity: 0.5;
    }

    .empty-state h2 {
      font-size: 2rem;
      color: #111827;
      margin-bottom: 12px;
    }

    .empty-state p {
      font-size: 1.125rem;
      color: #6b7280;
    }

    @keyframes fadeInDown {
      from {
        opacity: 0;
        transform: translateY(-30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes bounce {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-10px);
      }
    }

    @media (max-width: 768px) {
      .events-grid {
        grid-template-columns: 1fr;
        gap: 24px;
      }

      .page-title {
        font-size: 2rem;
      }

      .event-actions {
        flex-direction: column;
      }

      .quantity-selector {
        width: 100%;
      }
    }
  `]
})
export class EventsListComponent implements OnInit {
  events: Event[] = [];
  loading = true;
  error = '';
  quantities: { [key: number]: number } = {};
  Math = Math;

  constructor(
    private eventService: EventService,
    private cartService: CartService,
    private cartUIService: CartUIService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.loading = true;
    this.eventService.getAllEvents().subscribe({
      next: (events) => {
        this.events = events;
        this.loading = false;
        this.error = '';
      },
      error: (err) => {
        console.error('Error loading events:', err);
        this.error = err.error?.message || err.message || 'Erreur lors du chargement des événements';
        this.loading = false;
      }
    });
  }

  getQuantity(eventId: number | undefined): number {
    if (!eventId) return 0;
    return this.quantities[eventId] || 0;
  }

  increaseQuantity(eventId: number | undefined): void {
    if (!eventId) return;
    const current = this.getQuantity(eventId);
    const event = this.events.find(e => e.id === eventId);
    if (event && current < Math.min(4, event.availableTickets || 0)) {
      this.quantities[eventId] = current + 1;
    }
  }

  decreaseQuantity(eventId: number | undefined): void {
    if (!eventId) return;
    const current = this.getQuantity(eventId);
    if (current > 1) {
      this.quantities[eventId] = current - 1;
    } else {
      delete this.quantities[eventId];
    }
  }

  onQuantityChange(eventId: number | undefined, inputEvent: any): void {
    if (!eventId) return;
    const input = inputEvent.target as HTMLInputElement;
    const quantity = parseInt(input.value, 10);
    if (!isNaN(quantity) && quantity >= 1 && quantity <= 4) {
      this.quantities[eventId] = quantity;
    } else {
      const current = this.getQuantity(eventId);
      input.value = current.toString();
    }
  }

  isInCart(eventId: number | undefined): boolean {
    if (!eventId) return false;
    return this.cartService.getCartItems().some(item => item.event.id === eventId);
  }

  addToCart(event: Event): void {
    const quantity = this.getQuantity(event.id);
    if (!quantity || quantity < 1) {
      return;
    }

    const success = this.cartService.addToCart(event, quantity);
    if (success) {
      // Animation de confirmation
      delete this.quantities[event.id!];
      
      // Optionnel: ouvrir le panier automatiquement
      // this.cartUIService.openCart();
    } else {
      alert('Impossible d\'ajouter au panier. Vérifiez la disponibilité des tickets.');
    }
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
