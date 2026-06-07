import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { NotifyService } from '../../services/notify.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-brand">StyleShop</div>
        <h2>Crear cuenta</h2>
        <p class="subtitle">Únete y empieza a comprar</p>

        <form [formGroup]="form" (ngSubmit)="submit()">
          <div class="fg">
            <label>Nombre completo</label>
            <input type="text" formControlName="nombre" placeholder="Ana García">
            <span class="err" *ngIf="form.get('nombre')?.invalid && form.get('nombre')?.touched">
              Mínimo 3 caracteres
            </span>
          </div>
          <div class="fg">
            <label>Email</label>
            <input type="email" formControlName="email" placeholder="tu@email.com">
            <span class="err" *ngIf="form.get('email')?.invalid && form.get('email')?.touched">
              Email inválido
            </span>
          </div>
          <div class="fg">
            <label>Contraseña</label>
            <input type="password" formControlName="password" placeholder="Mínimo 6 caracteres">
            <span class="err" *ngIf="form.get('password')?.invalid && form.get('password')?.touched">
              Mínimo 6 caracteres
            </span>
          </div>

          <div *ngIf="error" class="error-msg">{{ error }}</div>

          <button type="submit" class="btn-primary full" [disabled]="form.invalid || loading">
            {{ loading ? 'Creando cuenta...' : 'Crear cuenta gratis' }}
          </button>
        </form>

        <p class="auth-link">¿Ya tienes cuenta? <a routerLink="/login">Inicia sesión</a></p>
      </div>
    </div>
  `,
  styleUrl: '../login/login.scss'
})
export class Register {
  private fb       = inject(FormBuilder);
  private usersSvc = inject(UsersService);
  private notify   = inject(NotifyService);
  private router   = inject(Router);

  error   = '';
  loading = false;
  form    = this.fb.group({
    nombre:   ['', [Validators.required, Validators.minLength(3)]],
    email:    ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error   = '';
    this.usersSvc.register(this.form.value).subscribe({
      next: () => {
        this.notify.show('¡Cuenta creada! Ahora inicia sesión 🎉', 'success');
        this.router.navigate(['/login']);
      },
      error: (err: any) => {
        this.error   = err.error?.message || 'Error al registrar';
        this.loading = false;
      }
    });
  }
}
