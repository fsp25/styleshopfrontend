import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
import { CartService } from './services/cart.service';
import { NotifyService } from './services/notify.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  auth   = inject(AuthService);
  cart   = inject(CartService);
  notify = inject(NotifyService);
  private router = inject(Router);

  constructor() {
    // Restaurar carrito del localStorage al iniciar
    this.cart.loadLocal();
  }

  logout() {
    this.auth.logout();
    this.cart.clearLocal();
    this.notify.show('Sesión cerrada. ¡Hasta pronto!', 'info');
    this.router.navigate(['/catalog']);
  }
}
