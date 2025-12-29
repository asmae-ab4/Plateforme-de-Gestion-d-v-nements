import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { EventService } from '../../services/event.service';
import { ReservationService } from '../../services/reservation.service';
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <h1 style="color: white; margin-bottom: 30px; text-align: center;">
        📊 Tableau de Bord
      </h1>

      <div class="grid grid-3" style="margin-bottom: 30px;">
        <div class="card fade-in">
          <h3 style="color: var(--primary-color); margin-bottom: 12px;">Événements</h3>
          <p style="font-size: 32px; font-weight: 600; color: var(--text-primary);">
            {{ stats.events }}
          </p>
          <a routerLink="/my-events" class="btn btn-outline" style="margin-top: 12px; width: 100%;">
            Voir mes événements
          </a>
        </div>

        <div class="card fade-in">
          <h3 style="color: var(--success-color); margin-bottom: 12px;">Réservations</h3>
          <p style="font-size: 32px; font-weight: 600; color: var(--text-primary);">
            {{ stats.reservations }}
          </p>
          <a routerLink="/reservations" class="btn btn-outline" style="margin-top: 12px; width: 100%;">
            Voir mes réservations
          </a>
        </div>

        <div class="card fade-in">
          <h3 style="color: var(--info-color); margin-bottom: 12px;">Paiements</h3>
          <p style="font-size: 32px; font-weight: 600; color: var(--text-primary);">
            {{ stats.payments }}
          </p>
          <a routerLink="/payments" class="btn btn-outline" style="margin-top: 12px; width: 100%;">
            Voir mes paiements
          </a>
        </div>
      </div>

      <div class="card fade-in">
        <h2 class="card-header">Bienvenue, {{ currentUser?.username }} !</h2>
        <p style="margin-bottom: 20px;">
          Rôle: <strong>{{ currentUser?.role === 'ORGANIZER' ? 'Organisateur' : 'Client' }}</strong>
        </p>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <a routerLink="/events" class="btn btn-primary">Voir tous les événements</a>
          <a *ngIf="currentUser?.role === 'ORGANIZER'" routerLink="/events/create" class="btn btn-secondary">
            Créer un événement
          </a>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  currentUser: any = null;
  stats = {
    events: 0,
    reservations: 0,
    payments: 0
  };

  constructor(
    public authService: AuthService,
    private eventService: EventService,
    private reservationService: ReservationService,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    this.loadStats();
  }

  loadStats(): void {
    if (this.authService.isOrganizer()) {
      this.eventService.getMyEvents().subscribe(events => {
        this.stats.events = events.length;
      });
    }

    this.reservationService.getMyReservations().subscribe(reservations => {
      this.stats.reservations = reservations.length;
    });

    this.paymentService.getMyPayments().subscribe(payments => {
      this.stats.payments = payments.length;
    });
  }
}

