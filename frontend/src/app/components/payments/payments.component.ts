import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentService, Payment } from '../../services/payment.service';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1 style="color: white; margin-bottom: 30px; text-align: center;">💳 Mes Paiements</h1>

      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Chargement...</p>
      </div>

      <div *ngIf="error" class="alert alert-error">{{ error }}</div>

      <div *ngIf="!loading && payments.length > 0" class="grid grid-2">
        <div class="card fade-in" *ngFor="let payment of payments">
          <h3 style="margin-bottom: 12px; color: var(--primary-color);">
            Paiement #{{ payment.id }}
          </h3>
          
          <div style="margin-bottom: 16px;">
            <p><strong>Montant:</strong> {{ payment.amount }}€</p>
            <p><strong>Status:</strong> 
              <span [ngClass]="{
                'status-pending': payment.status === 'PENDING',
                'status-paid': payment.status === 'PAID',
                'status-failed': payment.status === 'FAILED'
              }">
                {{ getStatusLabel(payment.status) }}
              </span>
            </p>
            <p *ngIf="payment.transactionId"><strong>Transaction ID:</strong> {{ payment.transactionId }}</p>
            <p><strong>Date:</strong> {{ formatDate(payment.createdAt!) }}</p>
          </div>
        </div>
      </div>

      <div *ngIf="!loading && payments.length === 0" class="card" style="text-align: center;">
        <p>Vous n'avez pas encore effectué de paiement.</p>
      </div>
    </div>
  `,
  styles: [`
    .status-pending {
      color: var(--warning-color);
      font-weight: 600;
    }
    .status-paid {
      color: var(--success-color);
      font-weight: 600;
    }
    .status-failed {
      color: var(--danger-color);
      font-weight: 600;
    }
  `]
})
export class PaymentsComponent implements OnInit {
  payments: Payment[] = [];
  loading = true;
  error = '';

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments(): void {
    this.loading = true;
    this.paymentService.getMyPayments().subscribe({
      next: (payments) => {
        this.payments = payments;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des paiements';
        this.loading = false;
      }
    });
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'PENDING': 'En attente',
      'PAID': 'Payé',
      'FAILED': 'Échoué'
    };
    return labels[status] || status;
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

