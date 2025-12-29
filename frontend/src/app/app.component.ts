import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { CartComponent } from './components/cart/cart.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, CartComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
    <app-cart></app-cart>
  `,
  styles: [`
    .main-content {
      min-height: calc(100vh - 80px);
      padding: 40px 0;
      animation: fadeIn 0.5s ease-out;
    }
  `]
})
export class AppComponent {
  title = 'Event Platform';
}

