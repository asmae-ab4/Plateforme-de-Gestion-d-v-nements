import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-container">
      <div class="auth-card card fade-in">
        <h2 class="card-header">Connexion</h2>
        <div *ngIf="error" class="alert alert-error">{{ error }}</div>
        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <div class="form-group">
            <label class="form-label">Nom d'utilisateur</label>
            <input
              type="text"
              class="form-control"
              [(ngModel)]="username"
              name="username"
              required
              #usernameInput="ngModel"
            />
            <div *ngIf="usernameInput.invalid && usernameInput.touched" class="error-message">
              Le nom d'utilisateur est requis
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Mot de passe</label>
            <input
              type="password"
              class="form-control"
              [(ngModel)]="password"
              name="password"
              required
              #passwordInput="ngModel"
            />
            <div *ngIf="passwordInput.invalid && passwordInput.touched" class="error-message">
              Le mot de passe est requis
            </div>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="loading || loginForm.invalid" style="width: 100%;">
            <span *ngIf="!loading">Se connecter</span>
            <span *ngIf="loading">Connexion...</span>
          </button>
        </form>
        <p style="text-align: center; margin-top: 20px;">
          Pas encore de compte ? <a routerLink="/register" style="color: var(--primary-color);">S'inscrire</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 200px);
    }
    .auth-card {
      width: 100%;
      max-width: 400px;
    }
  `]
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.username || !this.password) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.login(this.username, this.password).subscribe({
      next: () => {
        this.router.navigate(['/events']);
      },
      error: (err) => {
        console.error('Login error:', err);
        // Gérer différents formats de réponse d'erreur
        if (typeof err.error === 'string') {
          this.error = err.error;
        } else if (err.error?.message) {
          this.error = err.error.message;
        } else if (err.message) {
          this.error = err.message;
        } else {
          this.error = 'Erreur de connexion. Vérifiez que les services backend sont démarrés.';
        }
        this.loading = false;
      }
    });
  }
}

