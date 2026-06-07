import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h2 class="orders-title">Mis Pedidos 📦</h2>
    @if (loading()) {
      <p class="msg">Cargando pedidos...</p>
    } @else if (orders().length === 0) {
      <div class="empty-orders">
        <p>No tienes pedidos todavía.</p>
        <a routerLink="/catalog" class="btn-primary">Ir al catálogo</a>
      </div>
    } @else {
      <div class="orders-list">
        @for (o of orders(); track o._id) {
          <div class="order-card">
            <div class="order-header">
              <span class="order-id">Pedido #{{ o._id.slice(-6).toUpperCase() }}</span>
              <span class="status" [ngClass]="o.estado">{{ o.estado }}</span>
              <span class="date">{{ o.createdAt | date:'dd/MM/yyyy' }}</span>
            </div>
            <div class="order-items">
              @for (item of o.items; track item.nombre) {
                <span class="item-chip">{{ item.nombre }} × {{ item.cantidad }}</span>
              }
            </div>
            <div class="order-footer">
              <span>{{ o.metodo_pago }}</span>
              <strong class="order-total">${{ o.total | number:'1.2-2' }}</strong>
            </div>
          </div>
        }
      </div>
    }
  `,
  styles: [`
    .orders-title { font-family: 'Playfair Display', serif; font-size: 2rem; margin-bottom: 28px; }
    .msg { color: var(--muted); }
    .empty-orders { text-align:center; padding:60px 20px; background:var(--surface); border-radius:14px;
      p { color:var(--muted); font-size:1.1rem; margin-bottom:20px; }
    }
    .orders-list { display:flex; flex-direction:column; gap:16px; }
    .order-card { background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:20px; }
    .order-header { display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:12px;
      .order-id { font-weight:700; font-size:0.9rem; }
      .date { font-size:0.82rem; color:var(--muted); margin-left:auto; }
    }
    .status { padding:3px 12px; border-radius:20px; font-size:0.78rem; font-weight:700; text-transform:capitalize;
      &.pendiente { background:#fff3cd; color:#856404; }
      &.pagado    { background:#d4edda; color:#155724; }
      &.enviado   { background:#cce5ff; color:#004085; }
      &.entregado { background:#d4edda; color:#155724; }
      &.cancelado { background:#f8d7da; color:#721c24; }
    }
    .order-items { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; }
    .item-chip { background:#f0f0f0; padding:4px 12px; border-radius:20px; font-size:0.8rem; }
    .order-footer { display:flex; justify-content:space-between; align-items:center; font-size:0.88rem; color:var(--muted);
      .order-total { font-size:1.1rem; color:var(--primary); }
    }
  `]
})
export class OrdersComponent implements OnInit {
  private orderSvc = inject(OrderService);
  orders  = signal<any[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.orderSvc.getMyOrders().subscribe({
      next:  data => { this.orders.set(data); this.loading.set(false); },
      error: ()   => this.loading.set(false)
    });
  }
}
