import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { EventsListComponent } from './components/events/events-list/events-list.component';
import { EventCreateComponent } from './components/events/event-create/event-create.component';
import { EventEditComponent } from './components/events/event-edit/event-edit.component';
import { MyEventsComponent } from './components/events/my-events/my-events.component';
import { ReservationsComponent } from './components/reservations/reservations.component';
import { PaymentsComponent } from './components/payments/payments.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/events', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'events', component: EventsListComponent, canActivate: [authGuard] },
  { path: 'events/create', component: EventCreateComponent, canActivate: [authGuard] },
  { path: 'events/edit/:id', component: EventEditComponent, canActivate: [authGuard] },
  { path: 'my-events', component: MyEventsComponent, canActivate: [authGuard] },
  { path: 'reservations', component: ReservationsComponent, canActivate: [authGuard] },
  { path: 'payments', component: PaymentsComponent, canActivate: [authGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/events' }
];

