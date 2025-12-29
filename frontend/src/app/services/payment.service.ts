import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Payment {
  id?: number;
  reservationId: number;
  userId: number;
  amount: number;
  status: 'PENDING' | 'PAID' | 'FAILED';
  transactionId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PaymentRequest {
  reservationId: number;
}

export interface ReservationAndPaymentRequest {
  eventId: number;
  quantity: number;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  processPayment(request: PaymentRequest): Observable<Payment> {
    return this.http.post<Payment>(`${this.apiUrl}/payments`, request);
  }

  createReservationAndPayment(request: ReservationAndPaymentRequest): Observable<Payment> {
    return this.http.post<Payment>(`${this.apiUrl}/payments/with-reservation`, request);
  }

  getMyPayments(): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.apiUrl}/payments/my-payments`);
  }

  getPaymentById(id: number): Observable<Payment> {
    return this.http.get<Payment>(`${this.apiUrl}/payments/${id}`);
  }

  getPaymentByReservationId(reservationId: number): Observable<Payment> {
    return this.http.get<Payment>(`${this.apiUrl}/payments/reservation/${reservationId}`);
  }
}

