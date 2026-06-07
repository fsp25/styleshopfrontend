import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);
  private api  = '/api/orders';

  private headers() {
    return new HttpHeaders({ Authorization: `Bearer ${localStorage.getItem('token') || ''}` });
  }

  getMyOrders(): Observable<any[]> {
    return this.http.get<any[]>(this.api, { headers: this.headers() });
  }

  createOrder(payload: any): Observable<any> {
    return this.http.post(this.api, payload, { headers: this.headers() });
  }
}
