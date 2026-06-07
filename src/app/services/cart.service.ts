import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Product } from './product.service';

export interface CartItem {
  product: Product;
  talla:   string;
  color:   string;
  cantidad: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private http = inject(HttpClient);
  items = signal<CartItem[]>([]);

  totalItems  = computed(() => this.items().reduce((s, i) => s + i.cantidad, 0));
  totalPrice  = computed(() =>
    +this.items().reduce((s, i) => s + (i.product.precio_final ?? i.product.precio) * i.cantidad, 0).toFixed(2)
  );

  private headers() {
    const token = localStorage.getItem('token');
    return token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : new HttpHeaders();
  }

  add(product: Product, talla: string, color: string, cantidad = 1) {
    this.items.update(items => {
      const idx = items.findIndex(i => i.product._id === product._id && i.talla === talla && i.color === color);
      if (idx >= 0) {
        const copy = [...items];
        copy[idx] = { ...copy[idx], cantidad: copy[idx].cantidad + cantidad };
        return copy;
      }
      return [...items, { product, talla, color, cantidad }];
    });
    this.saveLocal();
  }

  update(productId: string, talla: string, color: string, cantidad: number) {
    this.items.update(items => {
      const copy = items.map(i =>
        i.product._id === productId && i.talla === talla && i.color === color
          ? { ...i, cantidad }
          : i
      ).filter(i => i.cantidad > 0);
      return copy;
    });
    this.saveLocal();
  }

  remove(productId: string, talla: string, color: string) {
    this.items.update(items =>
      items.filter(i => !(i.product._id === productId && i.talla === talla && i.color === color))
    );
    this.saveLocal();
  }

  clear() {
    this.items.set([]);
    this.clearLocal();
  }

  clearLocal() {
    localStorage.removeItem('cart');
    this.items.set([]);
  }

  saveLocal() {
    localStorage.setItem('cart', JSON.stringify(this.items()));
  }

  loadLocal() {
    const raw = localStorage.getItem('cart');
    if (raw) {
      try { this.items.set(JSON.parse(raw)); } catch { this.items.set([]); }
    }
  }
}
