import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  _id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  precio_final: number;
  categoria: string;
  tallas: string[];
  colores: string[];
  imagen_url: string;
  stock: number;
  destacado: boolean;
  descuento: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = '/api/products';
  constructor(private http: HttpClient) {}

  getAll(filters: any = {}): Observable<Product[]> {
    const params: any = {};
    if (filters.categoria) params['categoria'] = filters.categoria;
    if (filters.buscar)    params['buscar']    = filters.buscar;
    if (filters.min)       params['min']       = filters.min;
    if (filters.max)       params['max']       = filters.max;
    return this.http.get<Product[]>(this.api, { params });
  }

  getById(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.api}/${id}`);
  }
}
