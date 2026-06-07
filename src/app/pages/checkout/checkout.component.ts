import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { NotifyService } from '../../services/notify.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl:    './checkout.component.scss'
})
export class CheckoutComponent {
  private fb       = inject(FormBuilder);
  private orderSvc = inject(OrderService);
  private cartSvc  = inject(CartService);
  private notify   = inject(NotifyService);
  private router   = inject(Router);

  cart    = this.cartSvc;
  loading = signal(false);
  success = signal(false);

  form: FormGroup = this.fb.group({
    calle:       ['', Validators.required],
    ciudad:      ['', Validators.required],
    cp:          ['', Validators.required],
    estado:      ['', Validators.required],
    metodo_pago: ['tarjeta', Validators.required],
    notas:       ['']
  });

  submit() {
    if (this.form.invalid || this.cart.items().length === 0) return;
    this.loading.set(true);

    const { calle, ciudad, cp, estado, metodo_pago, notas } = this.form.value;
    this.orderSvc.createOrder({
      direccion_envio: { calle, ciudad, cp, estado },
      metodo_pago,
      notas
    }).subscribe({
      next: () => {
        this.cart.clear();
        this.success.set(true);
        this.loading.set(false);
        this.notify.show('¡Pedido realizado con éxito! 🎉', 'success');
        setTimeout(() => this.router.navigate(['/orders']), 2000);
      },
      error: (err) => {
        this.notify.show(err.error?.message || 'Error al procesar el pedido', 'error');
        this.loading.set(false);
      }
    });
  }
}
