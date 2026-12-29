import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section style="max-width: 440px; margin: 24px auto;">
      <form class="card" [formGroup]="form" (ngSubmit)="submit()">
        <h2 style="margin: 0 0 8px 0;">API Sign In</h2>
        <p style="margin: 0 0 14px 0; color: var(--muted); font-size: 0.88rem;">
          Authenticates against Day 8 Laravel <code>/api/auth/login</code> and stores the Bearer token.
        </p>

        <div *ngIf="errorMsg" class="alert-error">{{ errorMsg }}</div>

        <div style="display: grid; gap: 12px;">
          <label>
            Email
            <input type="email" formControlName="email" />
          </label>
          <label>
            Password
            <input type="password" formControlName="password" />
          </label>
          <button type="submit" class="btn btn-primary" [disabled]="loading">
            {{ loading ? 'Signing in...' : 'Sign In' }}
          </button>
        </div>
      </form>
    </section>
  `
})
export class LoginComponent {
  form: FormGroup;
  loading = false;
  errorMsg = '';

  constructor(private readonly fb: FormBuilder, private readonly auth: AuthService, private readonly router: Router) {
    this.form = this.fb.group({
      email: ['admin@facilityhub.local', [Validators.required, Validators.email]],
      password: ['password123', Validators.required]
    });
  }

  submit(): void {
    this.errorMsg = '';
    if (this.form.invalid) {
      this.errorMsg = 'Enter a valid email and password.';
      return;
    }
    this.loading = true;
    const { email, password } = this.form.value;
    this.auth.login(email, password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Login failed. Verify Laravel API is running.';
      }
    });
  }
}
