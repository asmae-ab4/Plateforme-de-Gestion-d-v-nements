import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EventService, Event } from '../../../services/event.service';

@Component({
  selector: 'app-event-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="card fade-in" style="max-width: 600px; margin: 0 auto;">
        <h2 class="card-header">Créer un Événement</h2>
        <div *ngIf="error" class="alert alert-error">{{ error }}</div>
        <div *ngIf="success" class="alert alert-success">{{ success }}</div>
        <form (ngSubmit)="onSubmit()" #eventForm="ngForm">
          <div class="form-group">
            <label class="form-label">Titre *</label>
            <input
              type="text"
              class="form-control"
              [(ngModel)]="event.title"
              name="title"
              required
              minlength="3"
            />
          </div>
          <div class="form-group">
            <label class="form-label">Description *</label>
            <textarea
              class="form-control"
              [(ngModel)]="event.description"
              name="description"
              rows="4"
              required
            ></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Lieu *</label>
            <input
              type="text"
              class="form-control"
              [(ngModel)]="event.location"
              name="location"
              required
            />
          </div>
          <div class="grid grid-2">
            <div class="form-group">
              <label class="form-label">Date de début *</label>
              <input
                type="datetime-local"
                class="form-control"
                [(ngModel)]="startDate"
                name="startDate"
                required
                (change)="updateDates()"
              />
            </div>
            <div class="form-group">
              <label class="form-label">Date de fin *</label>
              <input
                type="datetime-local"
                class="form-control"
                [(ngModel)]="endDate"
                name="endDate"
                required
                (change)="updateDates()"
              />
            </div>
          </div>
          <div class="grid grid-2">
            <div class="form-group">
              <label class="form-label">Prix (€) *</label>
              <input
                type="number"
                class="form-control"
                [(ngModel)]="event.price"
                name="price"
                required
                min="0.01"
                step="0.01"
              />
            </div>
            <div class="form-group">
              <label class="form-label">Nombre de tickets *</label>
              <input
                type="number"
                class="form-control"
                [(ngModel)]="event.totalTickets"
                name="totalTickets"
                required
                min="1"
              />
            </div>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="loading || eventForm.invalid" style="width: 100%;">
            <span *ngIf="!loading">Créer l'événement</span>
            <span *ngIf="loading">Création...</span>
          </button>
        </form>
      </div>
    </div>
  `
})
export class EventCreateComponent {
  event: Partial<Event> = {
    title: '',
    description: '',
    location: '',
    price: 0,
    totalTickets: 0
  };
  startDate = '';
  endDate = '';
  error = '';
  success = '';
  loading = false;

  constructor(
    private eventService: EventService,
    private router: Router
  ) {}

  updateDates(): void {
    if (this.startDate) {
      this.event.startDate = new Date(this.startDate).toISOString();
    }
    if (this.endDate) {
      this.event.endDate = new Date(this.endDate).toISOString();
    }
  }

  onSubmit(): void {
    this.updateDates();
    
    if (!this.event.title || !this.event.description || !this.event.location) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    this.eventService.createEvent(this.event as Event).subscribe({
      next: () => {
        this.success = 'Événement créé avec succès !';
        setTimeout(() => {
          this.router.navigate(['/my-events']);
        }, 1500);
      },
      error: (err) => {
        this.error = err.error?.message || 'Erreur lors de la création de l\'événement';
        this.loading = false;
      }
    });
  }
}

