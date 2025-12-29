import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-container">
      <div class="auth-card card fade-in">
        <h2 class="card-header">Inscription</h2>
        <div *ngIf="error" class="alert alert-error">{{ error }}</div>
        <div *ngIf="success" class="alert alert-success">{{ success }}</div>
        <form (ngSubmit)="onSubmit()" #registerForm="ngForm">
          <div class="form-group">
            <label class="form-label">Nom d'utilisateur</label>
            <input
              type="text"
              class="form-control"
              [(ngModel)]="username"
              name="username"
              required
              minlength="3"
              #usernameInput="ngModel"
            />
            <div *ngIf="usernameInput.invalid && usernameInput.touched" class="error-message">
              Le nom d'utilisateur doit contenir au moins 3 caractères
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input
              type="email"
              class="form-control"
              [(ngModel)]="email"
              name="email"
              required
              email
              #emailInput="ngModel"
            />
            <div *ngIf="emailInput.invalid && emailInput.touched" class="error-message">
              Email invalide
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
              minlength="6"
              #passwordInput="ngModel"
            />
            <div *ngIf="passwordInput.invalid && passwordInput.touched" class="error-message">
              Le mot de passe doit contenir au moins 6 caractères
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Rôle</label>
            <select class="form-control" [(ngModel)]="role" name="role">
              <option value="USER">Client</option>
              <option value="ORGANIZER">Organisateur</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="loading || registerForm.invalid" style="width: 100%;">
            <span *ngIf="!loading">S'inscrire</span>
            <span *ngIf="loading">Inscription...</span>
          </button>
        </form>
        <p style="text-align: center; margin-top: 20px;">
          Déjà un compte ? <a routerLink="/login" style="color: var(--primary-color);">Se connecter</a>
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
export class RegisterComponent {
  username = '';
  email = '';
  password = '';
  role: 'USER' | 'ORGANIZER' = 'USER';
  error = '';
  success = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.username || !this.email || !this.password) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    this.authService.register(this.username, this.email, this.password, this.role).subscribe({
      next: () => {
        this.success = 'Inscription réussie ! Redirection...';
        setTimeout(() => {
          this.router.navigate(['/events']);
        }, 1500);
      },
      error: (err) => {
        console.error('Register error:', err);
        // Gérer différents formats de réponse d'erreur
        if (typeof err.error === 'string') {
          this.error = err.error;
        } else if (err.error?.message) {
          this.error = err.error.message;
        } else if (err.message) {
          this.error = err.message;
        } else {
          this.error = 'Erreur lors de l\'inscription. Vérifiez que les services backend sont démarrés.';
        }
        this.loading = false;
      }
    });
  }
}

