import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { EventService, Event } from '../../../services/event.service';

@Component({
  selector: 'app-my-events',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px;">
        <h1 style="color: white;">Mes Événements</h1>
        <a routerLink="/events/create" class="btn btn-primary">+ Créer un Événement</a>
      </div>

      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Chargement...</p>
      </div>

      <div *ngIf="error" class="alert alert-error">{{ error }}</div>

      <div class="grid grid-2" *ngIf="!loading && events.length > 0">
        <div class="card fade-in" *ngFor="let event of events">
          <h3 style="margin-bottom: 12px; color: var(--primary-color);">{{ event.title }}</h3>
          <p style="color: var(--text-secondary); margin-bottom: 16px;">{{ event.description }}</p>
          
          <div style="margin-bottom: 16px;">
            <p><strong>📍 Lieu:</strong> {{ event.location }}</p>
            <p><strong>📅 Date:</strong> {{ formatDate(event.startDate) }}</p>
            <p><strong>💰 Prix:</strong> {{ event.price }}€</p>
            <p><strong>🎫 Disponibles:</strong> {{ event.availableTickets }} / {{ event.totalTickets }}</p>
            <p><strong>Status:</strong> 
              <span [style.color]="event.active ? 'var(--success-color)' : 'var(--danger-color)'">
                {{ event.active ? 'Actif' : 'Inactif' }}
              </span>
            </p>
          </div>

          <div style="display: flex; gap: 12px; margin-top: 20px;">
            <button (click)="editEvent(event.id!)" class="btn btn-secondary" style="flex: 1;">
              Modifier
            </button>
            <button (click)="deleteEvent(event.id!)" class="btn btn-danger" style="flex: 1;">
              Supprimer
            </button>
          </div>
        </div>
      </div>

      <div *ngIf="!loading && events.length === 0" class="card" style="text-align: center;">
        <p>Vous n'avez pas encore créé d'événement.</p>
        <a routerLink="/events/create" class="btn btn-primary" style="margin-top: 20px;">
          Créer votre premier événement
        </a>
      </div>
    </div>
  `
})
export class MyEventsComponent implements OnInit {
  events: Event[] = [];
  loading = true;
  error = '';

  constructor(
    private eventService: EventService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.loading = true;
    this.eventService.getMyEvents().subscribe({
      next: (events) => {
        this.events = events;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des événements';
        this.loading = false;
      }
    });
  }

  editEvent(id: number): void {
    this.router.navigate(['/events/edit', id]);
  }

  deleteEvent(id: number): void {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      return;
    }

    this.eventService.deleteEvent(id).subscribe({
      next: () => {
        this.loadEvents();
      },
      error: (err) => {
        alert(err.error?.message || 'Erreur lors de la suppression');
      }
    });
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

