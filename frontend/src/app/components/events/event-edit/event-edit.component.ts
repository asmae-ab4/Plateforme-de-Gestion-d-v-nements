import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { EventService, Event } from '../../../services/event.service';

@Component({
  selector: 'app-event-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="card fade-in" style="max-width: 600px; margin: 0 auto;">
        <h2 class="card-header">Modifier un Événement</h2>
        <div *ngIf="error" class="alert alert-error">{{ error }}</div>
        <div *ngIf="success" class="alert alert-success">{{ success }}</div>
        <div *ngIf="loading && !event.id" class="loading">
          <div class="spinner"></div>
          <p>Chargement...</p>
        </div>
        <form (ngSubmit)="onSubmit()" #eventForm="ngForm" *ngIf="event.id">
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
            <span *ngIf="!loading">Modifier l'événement</span>
            <span *ngIf="loading">Modification...</span>
          </button>
        </form>
      </div>
    </div>
  `
})
export class EventEditComponent implements OnInit {
  event: Partial<Event> = {
    title: '',
    description: '',
    location: '',
    price: 0,
    totalTickets: 0
  };
  eventId: number | null = null;
  startDate = '';
  endDate = '';
  error = '';
  success = '';
  loading = false;

  constructor(
    private eventService: EventService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.eventId = +params['id'];
      this.loadEvent();
    });
  }

  loadEvent(): void {
    if (!this.eventId) return;

    this.loading = true;
    this.eventService.getEventById(this.eventId).subscribe({
      next: (event) => {
        this.event = event;
        // Convertir les dates ISO en format datetime-local
        if (event.startDate) {
          const start = new Date(event.startDate);
          this.startDate = this.formatDateForInput(start);
        }
        if (event.endDate) {
          const end = new Date(event.endDate);
          this.endDate = this.formatDateForInput(end);
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de l\'événement';
        this.loading = false;
      }
    });
  }

  formatDateForInput(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  updateDates(): void {
    if (this.startDate) {
      this.event.startDate = new Date(this.startDate).toISOString();
    }
    if (this.endDate) {
      this.event.endDate = new Date(this.endDate).toISOString();
    }
  }

  onSubmit(): void {
    if (!this.eventId) return;

    this.updateDates();
    
    if (!this.event.title || !this.event.description || !this.event.location) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    this.eventService.updateEvent(this.eventId, this.event as Event).subscribe({
      next: () => {
        this.success = 'Événement modifié avec succès !';
        setTimeout(() => {
          this.router.navigate(['/my-events']);
        }, 1500);
      },
      error: (err) => {
        this.error = err.error?.message || 'Erreur lors de la modification de l\'événement';
        this.loading = false;
      }
    });
  }
}

