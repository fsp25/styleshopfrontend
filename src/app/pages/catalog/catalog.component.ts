import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { NotifyService } from '../../services/notify.service';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalog.component.html',
  styleUrl:    './catalog.component.scss'
})
export class CatalogComponent implements OnInit {
  private productSvc = inject(ProductService);
  private cartSvc    = inject(CartService);
  private notify     = inject(NotifyService);

  products  = signal<Product[]>([]);
  loading   = signal(true);
  buscar    = '';
  categoria = '';
  selected: Product | null = null;
  selectedTalla = '';
  selectedColor = '';

  categorias = ['','camisas','pantalones','vestidos','chamarras','zapatos','accesorios'];

  ngOnInit() {
    this.cartSvc.loadLocal();
    this.load();
  }

  load() {
    this.loading.set(true);
    this.productSvc.getAll({ buscar: this.buscar, categoria: this.categoria }).subscribe({
      next: data => { this.products.set(data); this.loading.set(false); },
      error: ()   => this.loading.set(false)
    });
  }

  openModal(p: Product) {
    this.selected = p;
    this.selectedTalla = p.tallas[0] ?? '';
    this.selectedColor = p.colores[0] ?? '';
  }

  closeModal() { this.selected = null; }

  addToCart() {
    if (!this.selected) return;
    this.cartSvc.add(this.selected, this.selectedTalla, this.selectedColor);
    this.notify.show(`"${this.selected.nombre}" agregado al carrito 🛍️`, 'success');
    this.closeModal();
  }

  discountedPrice(p: Product) {
    return p.precio_final ?? p.precio;
  }
}
