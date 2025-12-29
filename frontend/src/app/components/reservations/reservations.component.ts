import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReservationService, Reservation } from '../../services/reservation.service';
import { EventService, Event } from '../../services/event.service';
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <h1 style="color: white; margin-bottom: 30px; text-align: center;">🎟️ Mes Réservations</h1>

      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Chargement...</p>
      </div>

      <div *ngIf="error" class="alert alert-error">{{ error }}</div>

      <div *ngIf="!loading && reservations.length > 0" class="grid grid-2">
        <div class="card fade-in" *ngFor="let reservation of reservations">
          <h3 style="margin-bottom: 12px; color: var(--primary-color);">
            {{ getEventTitle(reservation.eventId) }}
          </h3>
          
          <div style="margin-bottom: 16px;">
            <p><strong>Quantité:</strong> {{ reservation.quantity }} ticket(s)</p>
            <p><strong>Status:</strong> 
              <span [ngClass]="{
                'status-pending': reservation.status === 'PENDING',
                'status-confirmed': reservation.status === 'CONFIRMED',
                'status-cancelled': reservation.status === 'CANCELLED'
              }">
                {{ getStatusLabel(reservation.status) }}
              </span>
            </p>
            <p><strong>Date:</strong> {{ formatDate(reservation.createdAt!) }}</p>
          </div>

          <div style="display: flex; gap: 12px; margin-top: 20px;">
            <button
              *ngIf="reservation.status === 'PENDING'"
              (click)="payReservation(reservation)"
              class="btn btn-success"
              style="flex: 1;"
            >
              Payer
            </button>
            <button
              *ngIf="reservation.status === 'PENDING'"
              (click)="cancelReservation(reservation.id!)"
              class="btn btn-danger"
              style="flex: 1;"
            >
              Annuler
            </button>
          </div>
        </div>
      </div>

      <div *ngIf="!loading && reservations.length === 0" class="card" style="text-align: center;">
        <p>Vous n'avez pas encore de réservations.</p>
        <a routerLink="/events" class="btn btn-primary" style="margin-top: 20px;">
          Voir les événements
        </a>
      </div>
    </div>
  `,
  styles: [`
    .status-pending {
      color: var(--warning-color);
      font-weight: 600;
    }
    .status-confirmed {
      color: var(--success-color);
      font-weight: 600;
    }
    .status-cancelled {
      color: var(--danger-color);
      font-weight: 600;
    }
  `]
})
export class ReservationsComponent implements OnInit {
  reservations: Reservation[] = [];
  events: { [key: number]: Event } = {};
  loading = true;
  error = '';

  constructor(
    private reservationService: ReservationService,
    private eventService: EventService,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {
    this.loadReservations();
  }

  loadReservations(): void {
    this.loading = true;
    this.reservationService.getMyReservations().subscribe({
      next: (reservations) => {
        this.reservations = reservations;
        // Charger les détails des événements
        reservations.forEach(res => {
          this.eventService.getEventById(res.eventId).subscribe(event => {
            this.events[res.eventId] = event;
          });
        });
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des réservations';
        this.loading = false;
      }
    });
  }

  getEventTitle(eventId: number): string {
    return this.events[eventId]?.title || 'Chargement...';
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'PENDING': 'En attente',
      'CONFIRMED': 'Confirmée',
      'CANCELLED': 'Annulée'
    };
    return labels[status] || status;
  }

  payReservation(reservation: Reservation): void {
    this.paymentService.processPayment({ reservationId: reservation.id! }).subscribe({
      next: () => {
        alert('Paiement effectué avec succès !');
        this.loadReservations();
      },
      error: (err) => {
        alert(err.error?.message || 'Erreur lors du paiement');
      }
    });
  }

  cancelReservation(id: number): void {
    if (!confirm('Êtes-vous sûr de vouloir annuler cette réservation ?')) {
      return;
    }

    this.reservationService.cancelReservation(id).subscribe({
      next: () => {
        this.loadReservations();
      },
      error: (err) => {
        alert(err.error?.message || 'Erreur lors de l\'annulation');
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

