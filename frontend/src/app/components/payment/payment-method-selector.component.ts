import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export type PaymentMethod = 'CARD' | 'APPLE_PAY';

@Component({
  selector: 'app-payment-method-selector',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="payment-modal-overlay" (click)="onCancel()">
      <div class="payment-modal" (click)="$event.stopPropagation()">
        <div class="payment-modal-header">
          <h2>💳 Sélectionner le mode de paiement</h2>
          <button class="close-btn" (click)="onCancel()">✕</button>
        </div>

        <div class="payment-modal-body">
          <p class="payment-amount">Montant total: <strong>{{ totalAmount }}€</strong></p>

          <div class="payment-methods">
            <div 
              class="payment-method-card"
              [class.selected]="selectedMethod === 'CARD'"
              (click)="selectMethod('CARD')"
            >
              <div class="method-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                  <line x1="1" y1="10" x2="23" y2="10"></line>
                </svg>
              </div>
              <div class="method-content">
                <h3>Paiement par carte</h3>
                <p>Visa, Mastercard, American Express</p>
              </div>
              <div class="method-radio">
                <div class="radio-circle" [class.checked]="selectedMethod === 'CARD'"></div>
              </div>
            </div>

            <div 
              class="payment-method-card"
              [class.selected]="selectedMethod === 'APPLE_PAY'"
              (click)="selectMethod('APPLE_PAY')"
            >
              <div class="method-icon apple-pay">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
              </div>
              <div class="method-content">
                <h3>Apple Pay</h3>
                <p>Paiement rapide et sécurisé</p>
              </div>
              <div class="method-radio">
                <div class="radio-circle" [class.checked]="selectedMethod === 'APPLE_PAY'"></div>
              </div>
            </div>
          </div>

          <!-- Formulaire de carte bancaire -->
          <div class="card-form" *ngIf="selectedMethod === 'CARD'">
            <h3 class="form-title">Informations de la carte</h3>
            
            <div class="form-group">
              <label class="form-label">Numéro de carte *</label>
              <input
                type="text"
                class="form-control"
                [(ngModel)]="cardData.cardNumber"
                name="cardNumber"
                placeholder="1234 5678 9012 3456"
                maxlength="19"
                (input)="formatCardNumber()"
                required
              />
              <div *ngIf="cardErrors.cardNumber" class="error-message">{{ cardErrors.cardNumber }}</div>
            </div>

            <div class="form-group">
              <label class="form-label">Nom du titulaire *</label>
              <input
                type="text"
                class="form-control"
                [(ngModel)]="cardData.cardholderName"
                name="cardholderName"
                placeholder="JEAN DUPONT"
                (input)="validateCardholderName()"
                required
              />
              <div *ngIf="cardErrors.cardholderName" class="error-message">{{ cardErrors.cardholderName }}</div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Date d'expiration *</label>
                <input
                  type="text"
                  class="form-control"
                  [(ngModel)]="cardData.expiryDate"
                  name="expiryDate"
                  placeholder="MM/AA"
                  maxlength="5"
                  (input)="formatExpiryDate()"
                  required
                />
                <div *ngIf="cardErrors.expiryDate" class="error-message">{{ cardErrors.expiryDate }}</div>
              </div>

              <div class="form-group">
                <label class="form-label">CVV *</label>
                <input
                  type="text"
                  class="form-control"
                  [(ngModel)]="cardData.cvv"
                  name="cvv"
                  placeholder="123"
                  maxlength="4"
                  (input)="formatCVV()"
                  required
                />
                <div *ngIf="cardErrors.cvv" class="error-message">{{ cardErrors.cvv }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="payment-modal-footer">
          <button class="btn btn-secondary" (click)="onCancel()">Annuler</button>
          <button 
            class="btn btn-primary" 
            (click)="onConfirm()"
            [disabled]="!selectedMethod || processing || !isFormValid()"
          >
            <span *ngIf="!processing">Payer {{ totalAmount }}€</span>
            <span *ngIf="processing">Traitement en cours...</span>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .payment-modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      z-index: 10002;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      animation: fadeIn 0.3s ease;
      backdrop-filter: blur(4px);
    }

    .payment-modal {
      background: white;
      border-radius: 20px;
      max-width: 500px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      animation: slideUp 0.3s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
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

    .payment-modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px;
      border-bottom: 2px solid #f3f4f6;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
      border-radius: 20px 20px 0 0;
    }

    .payment-modal-header h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
    }

    .close-btn {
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

    .close-btn:hover {
      background: rgba(255, 255, 255, 0.3);
    }

    .payment-modal-body {
      padding: 24px;
    }

    .payment-amount {
      font-size: 18px;
      color: #374151;
      margin-bottom: 24px;
      text-align: center;
      padding: 16px;
      background: #f9fafb;
      border-radius: 12px;
    }

    .payment-amount strong {
      font-size: 24px;
      color: #6366f1;
    }

    .payment-methods {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .payment-method-card {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 20px;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      background: white;
    }

    .payment-method-card:hover {
      border-color: #6366f1;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);
    }

    .payment-method-card.selected {
      border-color: #6366f1;
      background: #f0f4ff;
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);
    }

    .method-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      flex-shrink: 0;
    }

    .method-icon svg {
      width: 28px;
      height: 28px;
    }

    .method-icon.apple-pay {
      background: #000;
    }

    .method-content {
      flex: 1;
    }

    .method-content h3 {
      margin: 0 0 4px 0;
      font-size: 18px;
      font-weight: 600;
      color: #111827;
    }

    .method-content p {
      margin: 0;
      font-size: 14px;
      color: #6b7280;
    }

    .method-radio {
      flex-shrink: 0;
    }

    .radio-circle {
      width: 24px;
      height: 24px;
      border: 2px solid #d1d5db;
      border-radius: 50%;
      transition: all 0.3s ease;
      position: relative;
    }

    .radio-circle.checked {
      border-color: #6366f1;
      background: #6366f1;
    }

    .radio-circle.checked::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 10px;
      height: 10px;
      background: white;
      border-radius: 50%;
    }

    .payment-modal-footer {
      display: flex;
      gap: 12px;
      padding: 24px;
      border-top: 2px solid #f3f4f6;
    }

    .payment-modal-footer .btn {
      flex: 1;
      padding: 16px;
      font-size: 16px;
      font-weight: 600;
      border-radius: 12px;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .payment-modal-footer .btn-secondary {
      background: #f3f4f6;
      color: #374151;
    }

    .payment-modal-footer .btn-secondary:hover {
      background: #e5e7eb;
    }

    .payment-modal-footer .btn-primary {
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
    }

    .payment-modal-footer .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
    }

    .payment-modal-footer .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    /* Formulaire de carte bancaire */
    .card-form {
      margin-top: 24px;
      padding-top: 24px;
      border-top: 2px solid #f3f4f6;
      animation: slideDown 0.3s ease;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .form-title {
      font-size: 20px;
      font-weight: 600;
      color: #111827;
      margin-bottom: 20px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      color: #374151;
      font-size: 14px;
    }

    .form-control {
      width: 100%;
      padding: 12px 16px;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 16px;
      font-family: inherit;
      transition: all 0.3s ease;
      background: white;
    }

    .form-control:focus {
      outline: none;
      border-color: #6366f1;
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    .form-control::placeholder {
      color: #9ca3af;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .error-message {
      color: #ef4444;
      font-size: 12px;
      margin-top: 4px;
      display: block;
    }

    @media (max-width: 768px) {
      .payment-modal {
        max-width: 100%;
        border-radius: 20px 20px 0 0;
        max-height: 90vh;
      }

      .payment-modal-header {
        border-radius: 20px 20px 0 0;
      }

      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class PaymentMethodSelectorComponent {
  @Input() totalAmount: number = 0;
  @Input() processing: boolean = false;
  @Output() methodSelected = new EventEmitter<PaymentMethod>();
  @Output() cancelled = new EventEmitter<void>();

  selectedMethod: PaymentMethod | null = null;

  cardData = {
    cardNumber: '',
    cardholderName: '',
    expiryDate: '',
    cvv: ''
  };

  cardErrors: { 
    cardNumber?: string;
    cardholderName?: string;
    expiryDate?: string;
    cvv?: string;
  } = {};

  selectMethod(method: PaymentMethod): void {
    this.selectedMethod = method;
    // Réinitialiser les erreurs lors du changement de méthode
    this.cardErrors = {};
    if (method === 'APPLE_PAY') {
      // Réinitialiser les données de carte si on passe à Apple Pay
      this.cardData = {
        cardNumber: '',
        cardholderName: '',
        expiryDate: '',
        cvv: ''
      };
    }
  }

  formatCardNumber(): void {
    // Supprimer tous les espaces
    let value = this.cardData.cardNumber.replace(/\s/g, '');
    
    // Ajouter des espaces tous les 4 chiffres
    value = value.match(/.{1,4}/g)?.join(' ') || value;
    
    // Limiter à 16 chiffres
    if (value.replace(/\s/g, '').length > 16) {
      value = value.slice(0, 19); // 16 chiffres + 3 espaces
    }
    
    this.cardData.cardNumber = value;
    this.validateCardNumber();
  }

  formatExpiryDate(): void {
    let value = this.cardData.expiryDate.replace(/\D/g, '');
    
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    
    this.cardData.expiryDate = value;
    this.validateExpiryDate();
  }

  formatCVV(): void {
    this.cardData.cvv = this.cardData.cvv.replace(/\D/g, '').slice(0, 4);
    this.validateCVV();
  }

  validateCardNumber(): void {
    const cardNumber = this.cardData.cardNumber.replace(/\s/g, '');
    if (!cardNumber) {
      this.cardErrors.cardNumber = '';
      return;
    }
    if (cardNumber.length < 13 || cardNumber.length > 19) {
      this.cardErrors.cardNumber = 'Le numéro de carte doit contenir entre 13 et 19 chiffres';
    } else if (!/^\d+$/.test(cardNumber)) {
      this.cardErrors.cardNumber = 'Le numéro de carte ne doit contenir que des chiffres';
    } else {
      this.cardErrors.cardNumber = '';
    }
  }

  validateExpiryDate(): void {
    const expiry = this.cardData.expiryDate;
    if (!expiry) {
      this.cardErrors.expiryDate = '';
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      this.cardErrors.expiryDate = 'Format invalide (MM/AA requis)';
      return;
    }
    const [month, year] = expiry.split('/').map(Number);
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    if (month < 1 || month > 12) {
      this.cardErrors.expiryDate = 'Le mois doit être entre 01 et 12';
    } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
      this.cardErrors.expiryDate = 'La date d\'expiration doit être dans le futur';
    } else {
      this.cardErrors.expiryDate = '';
    }
  }

  validateCVV(): void {
    const cvv = this.cardData.cvv;
    if (!cvv) {
      this.cardErrors.cvv = '';
      return;
    }
    if (cvv.length < 3 || cvv.length > 4) {
      this.cardErrors.cvv = 'Le CVV doit contenir 3 ou 4 chiffres';
    } else if (!/^\d+$/.test(cvv)) {
      this.cardErrors.cvv = 'Le CVV ne doit contenir que des chiffres';
    } else {
      this.cardErrors.cvv = '';
    }
  }

  validateCardholderName(): void {
    const name = this.cardData.cardholderName.trim();
    if (!name) {
      this.cardErrors.cardholderName = '';
      return;
    }
    if (name.length < 2) {
      this.cardErrors.cardholderName = 'Le nom doit contenir au moins 2 caractères';
    } else {
      this.cardErrors.cardholderName = '';
    }
  }

  isFormValid(): boolean {
    if (!this.selectedMethod) {
      return false;
    }

    if (this.selectedMethod === 'APPLE_PAY') {
      return true; // Apple Pay n'a pas besoin de formulaire
    }

    // Validation pour CARD
    this.validateCardNumber();
    this.validateExpiryDate();
    this.validateCVV();
    this.validateCardholderName();

    const hasErrors = Object.values(this.cardErrors).some(error => error !== '');
    if (hasErrors) {
      return false;
    }

    const cardNumber = this.cardData.cardNumber.replace(/\s/g, '');
    return !!(
      cardNumber.length >= 13 &&
      this.cardData.cardholderName.trim().length >= 2 &&
      this.cardData.expiryDate.length === 5 &&
      this.cardData.cvv.length >= 3
    );
  }

  onConfirm(): void {
    if (this.selectedMethod && this.isFormValid()) {
      // Pour Apple Pay, on envoie juste la méthode
      // Pour CARD, on pourrait aussi envoyer les données de carte (mais en production, il faudrait les envoyer de manière sécurisée)
      this.methodSelected.emit(this.selectedMethod);
    }
  }

  onCancel(): void {
    this.selectedMethod = null;
    this.cardData = {
      cardNumber: '',
      cardholderName: '',
      expiryDate: '',
      cvv: ''
    };
    this.cardErrors = {};
    this.cancelled.emit();
  }
}

