import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl:    './cart.component.scss'
})
export class CartComponent {
  cart = inject(CartService);
  auth = inject(AuthService);
  private router = inject(Router);

  updateQty(productId: string, talla: string, color: string, qty: number) {
    this.cart.update(productId, talla, color, qty);
  }

  remove(productId: string, talla: string, color: string) {
    this.cart.remove(productId, talla, color);
  }

  goCheckout() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login'], { queryParams: { next: 'checkout' } });
    } else {
      this.router.navigate(['/checkout']);
    }
  }
}
