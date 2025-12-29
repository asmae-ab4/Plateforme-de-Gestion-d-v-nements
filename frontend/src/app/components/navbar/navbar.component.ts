import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { CartUIService } from '../../services/cart-ui.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="container">
        <div class="navbar-content">
          <a routerLink="/" class="navbar-brand">
            <h2>🎫 Event Platform</h2>
          </a>
          <div class="navbar-menu">
            <ng-container *ngIf="authService.isAuthenticated()">
              <a routerLink="/events" class="nav-link">Événements</a>
              <ng-container *ngIf="!authService.isOrganizer()">
                <a routerLink="/payments" class="nav-link">Mes Paiements</a>
                <button class="cart-icon-btn" (click)="openCart()" title="Panier">
                  <span class="cart-icon">🛒</span>
                  <span class="cart-badge" *ngIf="cartItemCount > 0">{{ cartItemCount }}</span>
                </button>
              </ng-container>
              <ng-container *ngIf="authService.isOrganizer()">
                <a routerLink="/events/create" class="nav-link">Créer un Événement</a>
                <a routerLink="/my-events" class="nav-link">Mes Événements</a>
              </ng-container>
              <div class="user-menu">
                <span class="username">{{ currentUser?.username }}</span>
                <button (click)="logout()" class="btn btn-outline">Déconnexion</button>
              </div>
            </ng-container>
            <ng-container *ngIf="!authService.isAuthenticated()">
              <a routerLink="/login" class="nav-link">Connexion</a>
              <a routerLink="/register" class="btn btn-primary">Inscription</a>
            </ng-container>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: white;
      box-shadow: var(--shadow-lg);
      padding: 16px 0;
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    .navbar-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .navbar-brand h2 {
      margin: 0;
      color: var(--primary-color);
      font-size: 24px;
    }
    .navbar-menu {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .nav-link {
      text-decoration: none;
      color: var(--text-primary);
      font-weight: 500;
      transition: color 0.3s ease;
    }
    .nav-link:hover {
      color: var(--primary-color);
    }
    .user-menu {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .username {
      font-weight: 500;
      color: var(--text-secondary);
    }
    .cart-icon-btn {
      position: relative;
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 8px;
      font-size: 24px;
      transition: transform 0.2s ease;
    }
    .cart-icon-btn:hover {
      transform: scale(1.1);
    }
    .cart-icon {
      display: inline-block;
    }
    .cart-badge {
      position: absolute;
      top: 0;
      right: 0;
      background: var(--danger-color);
      color: white;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      font-size: 12px;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: pulse 0.5s ease;
    }
    @keyframes pulse {
      0% { transform: scale(0.8); }
      50% { transform: scale(1.2); }
      100% { transform: scale(1); }
    }
    @media (max-width: 768px) {
      .navbar-menu {
        flex-direction: column;
        gap: 12px;
      }
    }
  `]
})
export class NavbarComponent {
  currentUser$ = this.authService.currentUser$;
  currentUser: any = null;
  cartItemCount = 0;

  constructor(
    public authService: AuthService,
    private router: Router,
    private cartService: CartService,
    private cartUIService: CartUIService
  ) {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    
    this.cartService.cartItems$.subscribe(items => {
      this.cartItemCount = this.cartService.getTotalItems();
    });
  }

  openCart(): void {
    this.cartUIService.openCart();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

