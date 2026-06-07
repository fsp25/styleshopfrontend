import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotifyService } from '../../services/notify.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-brand">StyleShop</div>
        <h2>Iniciar sesión</h2>
        <p class="subtitle">Bienvenido de nuevo</p>

        <form [formGroup]="form" (ngSubmit)="submit()">
          <div class="fg">
            <label>Email</label>
            <input type="email" formControlName="email" placeholder="tu@email.com">
          </div>
          <div class="fg">
            <label>Contraseña</label>
            <input type="password" formControlName="password" placeholder="••••••••">
          </div>

          <div *ngIf="error" class="error-msg">{{ error }}</div>

          <button type="submit" class="btn-primary full" [disabled]="form.invalid || loading">
            {{ loading ? 'Ingresando...' : 'Ingresar' }}
          </button>
        </form>

        <p class="auth-link">¿No tienes cuenta? <a routerLink="/register">Regístrate gratis</a></p>

        <div class="demo-creds">
          <p>Cuentas demo:</p>
          <code>admin@tienda.com / admin123</code>
          <code>ana@tienda.com / usuario123</code>
        </div>
      </div>
    </div>
  `,
  styleUrl: './login.scss'
})
export class Login {
  private fb     = inject(FormBuilder);
  private auth   = inject(AuthService);
  private notify = inject(NotifyService);
  private router = inject(Router);
  private route  = inject(ActivatedRoute);

  error   = '';
  loading = false;
  form    = this.fb.group({
    email:    ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error   = '';
    this.auth.login(this.form.value as any).subscribe({
      next: (res: any) => {
        this.notify.show(`¡Bienvenido, ${res.nombre}! 👋`, 'success');
        const next = this.route.snapshot.queryParams['next'] || 'catalog';
        this.router.navigate([`/${next}`]);
      },
      error: (err: any) => {
        this.error   = err.error?.message || 'Credenciales inválidas';
        this.loading = false;
      }
    });
  }
}
