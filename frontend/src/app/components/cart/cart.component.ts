import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription, forkJoin, firstValueFrom } from 'rxjs';
import { CartService, CartItem } from '../../services/cart.service';
import { ReservationService } from '../../services/reservation.service';
import { PaymentService } from '../../services/payment.service';
import { CartUIService } from '../../services/cart-ui.service';
import { PaymentMethodSelectorComponent, PaymentMethod } from '../payment/payment-method-selector.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, PaymentMethodSelectorComponent],
  template: `
    <div class="cart-overlay" (click)="closeCart()" [class.active]="isOpen">
      <div class="cart-sidebar" (click)="$event.stopPropagation()" [class.active]="isOpen">
        <div class="cart-header">
          <h2>🛒 Mon Panier</h2>
          <button class="cart-close" (click)="closeCart()">✕</button>
        </div>

        <div class="cart-content">
          <div *ngIf="cartItems.length === 0" class="cart-empty">
            <div class="empty-icon">🛒</div>
            <p>Votre panier est vide</p>
            <button class="btn btn-primary" (click)="closeCart()">Parcourir les événements</button>
          </div>

          <div *ngIf="cartItems.length > 0" class="cart-items">
            <div class="cart-item" *ngFor="let item of cartItems; let i = index">
              <div class="cart-item-image">
                <div class="event-image-placeholder">
                  {{ item.event.title.charAt(0).toUpperCase() }}
                </div>
              </div>
              <div class="cart-item-details">
                <h4>{{ item.event.title }}</h4>
                <p class="cart-item-location">📍 {{ item.event.location }}</p>
                <p class="cart-item-date">📅 {{ formatDate(item.event.startDate) }}</p>
                <div class="cart-item-controls">
                  <button class="quantity-btn" (click)="decreaseQuantity(item.event.id!)" [disabled]="item.quantity <= 1">-</button>
                  <input
                    type="number"
                    class="quantity-input"
                    [value]="item.quantity"
                    min="1"
                    max="4"
                    (change)="onQuantityChange(item.event.id!, $event)"
                  />
                  <button class="quantity-btn" (click)="increaseQuantity(item.event.id!)" [disabled]="item.quantity >= 4">+</button>
                  <span class="cart-item-price">{{ item.price }}€</span>
                </div>
              </div>
              <button class="cart-item-remove" (click)="removeItem(item.event.id!)" title="Retirer">🗑️</button>
            </div>
          </div>
        </div>

        <div *ngIf="cartItems.length > 0" class="cart-footer">
          <div class="cart-summary">
            <div class="summary-row">
              <span>Sous-total:</span>
              <span>{{ getTotalPrice() }}€</span>
            </div>
            <div class="summary-row total">
              <span>Total:</span>
              <span>{{ getTotalPrice() }}€</span>
            </div>
          </div>
          <button 
            class="btn btn-primary btn-checkout" 
            (click)="showPaymentMethodSelector()"
            [disabled]="processing"
          >
            <span *ngIf="!processing">Commander ({{ getTotalItems() }} {{ getTotalItems() > 1 ? 'tickets' : 'ticket' }})</span>
            <span *ngIf="processing">Traitement en cours...</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Payment Method Selector Modal -->
    <app-payment-method-selector
      *ngIf="showPaymentSelector"
      [totalAmount]="getTotalPrice()"
      [processing]="processing"
      (methodSelected)="onPaymentMethodSelected($event)"
      (cancelled)="hidePaymentMethodSelector()"
    ></app-payment-method-selector>

    <!-- Email Form Modal -->
    <div class="email-modal-overlay" *ngIf="showEmailForm" (click)="cancelEmailForm()">
      <div class="email-modal" (click)="$event.stopPropagation()">
        <div class="email-modal-header">
          <h2>📧 Email pour les tickets</h2>
          <button class="close-btn" (click)="cancelEmailForm()">✕</button>
        </div>

        <div class="email-modal-body">
          <p class="email-description">
            Veuillez entrer votre adresse email pour recevoir vos tickets par email.
          </p>

          <div class="form-group">
            <label class="form-label">Adresse email *</label>
            <input
              type="email"
              class="form-control"
              [(ngModel)]="customerEmail"
              name="customerEmail"
              placeholder="exemple@email.com"
              (input)="validateEmail()"
              required
            />
            <div *ngIf="emailError" class="error-message">{{ emailError }}</div>
          </div>
        </div>

        <div class="email-modal-footer">
          <button class="btn btn-secondary" (click)="cancelEmailForm()">Annuler</button>
          <button 
            class="btn btn-primary" 
            (click)="confirmEmailAndPay()"
            [disabled]="!isEmailValid() || processing"
          >
            <span *ngIf="!processing">Confirmer et payer {{ getTotalPrice() }}€</span>
            <span *ngIf="processing">Traitement en cours...</span>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cart-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 9999;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.3s ease, visibility 0.3s ease;
      backdrop-filter: blur(4px);
    }

    .cart-overlay.active {
      opacity: 1;
      visibility: visible;
    }

    .cart-sidebar {
      position: fixed;
      top: 0;
      right: 0;
      width: 420px;
      max-width: 90vw;
      height: 100vh;
      background: white;
      box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
      transform: translateX(100%);
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      flex-direction: column;
      z-index: 10000;
    }

    .cart-sidebar.active {
      transform: translateX(0);
    }

    .cart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px;
      border-bottom: 2px solid #f3f4f6;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
    }

    .cart-header h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
    }

    .cart-close {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: white;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s ease;
    }

    .cart-close:hover {
      background: rgba(255, 255, 255, 0.3);
    }

    .cart-content {
      flex: 1;
      overflow-y: auto;
      padding: 20px;
    }

    .cart-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      text-align: center;
      color: #6b7280;
    }

    .empty-icon {
      font-size: 64px;
      margin-bottom: 16px;
      opacity: 0.5;
    }

    .cart-items {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .cart-item {
      display: flex;
      gap: 12px;
      padding: 16px;
      background: #f9fafb;
      border-radius: 12px;
      border: 1px solid #e5e7eb;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .cart-item:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .cart-item-image {
      flex-shrink: 0;
    }

    .event-image-placeholder {
      width: 60px;
      height: 60px;
      border-radius: 8px;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      font-weight: 600;
    }

    .cart-item-details {
      flex: 1;
      min-width: 0;
    }

    .cart-item-details h4 {
      margin: 0 0 8px 0;
      font-size: 16px;
      font-weight: 600;
      color: #111827;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .cart-item-location,
    .cart-item-date {
      margin: 4px 0;
      font-size: 12px;
      color: #6b7280;
    }

    .cart-item-controls {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 12px;
    }

    .quantity-btn {
      width: 32px;
      height: 32px;
      border: 1px solid #d1d5db;
      background: white;
      border-radius: 6px;
      cursor: pointer;
      font-size: 18px;
      font-weight: 600;
      color: #374151;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .quantity-btn:hover:not(:disabled) {
      background: #6366f1;
      color: white;
      border-color: #6366f1;
    }

    .quantity-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .quantity-input {
      width: 50px;
      height: 32px;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      text-align: center;
      font-size: 14px;
      font-weight: 600;
    }

    .cart-item-price {
      margin-left: auto;
      font-size: 16px;
      font-weight: 600;
      color: #6366f1;
    }

    .cart-item-remove {
      align-self: flex-start;
      background: transparent;
      border: none;
      cursor: pointer;
      font-size: 20px;
      padding: 4px;
      transition: transform 0.2s ease;
      opacity: 0.6;
    }

    .cart-item-remove:hover {
      transform: scale(1.2);
      opacity: 1;
    }

    .cart-footer {
      padding: 20px;
      border-top: 2px solid #f3f4f6;
      background: white;
    }

    .cart-summary {
      margin-bottom: 16px;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      font-size: 14px;
      color: #6b7280;
    }

    .summary-row.total {
      font-size: 18px;
      font-weight: 600;
      color: #111827;
      border-top: 1px solid #e5e7eb;
      padding-top: 12px;
      margin-top: 8px;
    }

    .btn-checkout {
      width: 100%;
      padding: 16px;
      font-size: 16px;
      font-weight: 600;
      border-radius: 8px;
    }

    .btn-checkout:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(20px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @media (max-width: 768px) {
      .cart-sidebar {
        width: 100vw;
      }
    }

    /* Email Modal Styles */
    .email-modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      z-index: 10003;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      animation: fadeIn 0.3s ease;
      backdrop-filter: blur(4px);
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .email-modal {
      background: white;
      border-radius: 20px;
      max-width: 500px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      animation: slideUp 0.3s ease;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .email-modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px;
      border-bottom: 2px solid #f3f4f6;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
      border-radius: 20px 20px 0 0;
    }

    .email-modal-header h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
    }

    .email-modal-header .close-btn {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: white;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s ease;
    }

    .email-modal-header .close-btn:hover {
      background: rgba(255, 255, 255, 0.3);
    }

    .email-modal-body {
      padding: 24px;
    }

    .email-description {
      font-size: 16px;
      color: #6b7280;
      margin-bottom: 24px;
      line-height: 1.5;
    }

    .email-modal-body .form-group {
      margin-bottom: 24px;
    }

    .email-modal-body .form-label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      color: #374151;
      font-size: 14px;
    }

    .email-modal-body .form-control {
      width: 100%;
      padding: 12px 16px;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 16px;
      font-family: inherit;
      transition: all 0.3s ease;
      background: white;
      box-sizing: border-box;
    }

    .email-modal-body .form-control:focus {
      outline: none;
      border-color: #6366f1;
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    .email-modal-body .form-control::placeholder {
      color: #9ca3af;
    }

    .error-message {
      color: #ef4444;
      font-size: 12px;
      margin-top: 4px;
      display: block;
    }

    .email-modal-footer {
      display: flex;
      gap: 12px;
      padding: 24px;
      border-top: 2px solid #f3f4f6;
    }

    .email-modal-footer .btn {
      flex: 1;
      padding: 16px;
      font-size: 16px;
      font-weight: 600;
      border-radius: 12px;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .email-modal-footer .btn-secondary {
      background: #f3f4f6;
      color: #374151;
    }

    .email-modal-footer .btn-secondary:hover {
      background: #e5e7eb;
    }

    .email-modal-footer .btn-primary {
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
    }

    .email-modal-footer .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
    }

    .email-modal-footer .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    @media (max-width: 768px) {
      .email-modal {
        max-width: 100%;
        border-radius: 20px 20px 0 0;
        max-height: 90vh;
      }

      .email-modal-header {
        border-radius: 20px 20px 0 0;
      }
    }
  `],
})
export class CartComponent implements OnInit, OnDestroy {
  cartItems: CartItem[] = [];
  isOpen = false;
  processing = false;
  showPaymentSelector = false;
  showEmailForm = false;
  selectedPaymentMethod: PaymentMethod | null = null;
  customerEmail = '';
  emailError = '';
  private subscriptions = new Subscription();

  constructor(
    private cartService: CartService,
    private reservationService: ReservationService,
    private paymentService: PaymentService,
    private router: Router,
    private cartUIService: CartUIService
  ) {}

  ngOnInit(): void {
    this.subscriptions.add(
      this.cartService.cartItems$.subscribe(items => {
        this.cartItems = items;
      })
    );

    this.subscriptions.add(
      this.cartUIService.openCart$.subscribe(() => {
        this.openCart();
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  openCart(): void {
    this.isOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeCart(): void {
    this.isOpen = false;
    this.showPaymentSelector = false;
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape', ['$event'])
  handleEscape(event: KeyboardEvent): void {
    if (this.isOpen) {
      this.closeCart();
    }
  }

  increaseQuantity(eventId: number): void {
    const item = this.cartItems.find(i => i.event.id === eventId);
    if (item && item.quantity < 4) {
      this.cartService.updateQuantity(eventId, item.quantity + 1);
    }
  }

  decreaseQuantity(eventId: number): void {
    const item = this.cartItems.find(i => i.event.id === eventId);
    if (item && item.quantity > 1) {
      this.cartService.updateQuantity(eventId, item.quantity - 1);
    }
  }

  onQuantityChange(eventId: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const quantity = parseInt(input.value, 10);
    if (!isNaN(quantity) && quantity >= 1 && quantity <= 4) {
      this.cartService.updateQuantity(eventId, quantity);
    } else {
      // Reset to current quantity
      const item = this.cartItems.find(i => i.event.id === eventId);
      if (item) {
        input.value = item.quantity.toString();
      }
    }
  }

  removeItem(eventId: number): void {
    this.cartService.removeFromCart(eventId);
  }

  getTotalPrice(): number {
    return this.cartService.getTotalPrice();
  }

  getTotalItems(): number {
    return this.cartService.getTotalItems();
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  showPaymentMethodSelector(): void {
    if (this.cartItems.length === 0 || this.processing) {
      return;
    }
    this.showPaymentSelector = true;
  }

  hidePaymentMethodSelector(): void {
    this.showPaymentSelector = false;
  }

  onPaymentMethodSelected(paymentMethod: PaymentMethod): void {
    if (this.processing || this.cartItems.length === 0) {
      return;
    }

    // Stocker la méthode de paiement sélectionnée
    this.selectedPaymentMethod = paymentMethod;
    
    // Masquer le sélecteur de paiement
    this.showPaymentSelector = false;
    
    // Afficher le formulaire d'email
    this.showEmailForm = true;
    this.customerEmail = ''; // Réinitialiser l'email
    this.emailError = '';
  }

  cancelEmailForm(): void {
    this.showEmailForm = false;
    this.customerEmail = '';
    this.emailError = '';
    this.selectedPaymentMethod = null;
  }

  validateEmail(): void {
    const email = this.customerEmail.trim();
    if (!email) {
      this.emailError = '';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.emailError = 'Veuillez entrer une adresse email valide';
    } else {
      this.emailError = '';
    }
  }

  isEmailValid(): boolean {
    const email = this.customerEmail.trim();
    if (!email) {
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && !this.emailError;
  }

  async confirmEmailAndPay(): Promise<void> {
    if (!this.isEmailValid() || this.processing || !this.selectedPaymentMethod || this.cartItems.length === 0) {
      return;
    }

    this.processing = true;

    try {
      // Créer les réservations et les paiements de manière atomique pour chaque item du panier
      // Si le paiement échoue, la réservation est automatiquement supprimée
      const paymentObservables = this.cartItems.map(item =>
        this.paymentService.createReservationAndPayment({
          eventId: item.event.id!,
          quantity: item.quantity,
          email: this.customerEmail
        })
      );

      const payments = await firstValueFrom(forkJoin(paymentObservables));

      // Vider le panier
      this.cartService.clearCart();

      // Fermer le panier et le formulaire d'email
      this.closeCart();
      this.showEmailForm = false;
      this.customerEmail = '';
      this.selectedPaymentMethod = null;

      // Afficher un message de succès et rediriger
      alert(`Paiement effectué avec succès via ${this.selectedPaymentMethod === 'APPLE_PAY' ? 'Apple Pay' : 'carte'} ! Vos tickets seront envoyés à ${this.customerEmail}`);
      this.router.navigate(['/reservations']);
    } catch (error: any) {
      console.error('Payment error:', error);
      alert(error.error?.message || error.error || 'Erreur lors du paiement. Veuillez réessayer.');
      // Réafficher le formulaire d'email en cas d'erreur
      this.showEmailForm = true;
    } finally {
      this.processing = false;
    }
  }
}

