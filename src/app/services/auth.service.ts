import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface AuthUser { nombre: string; email: string; role: string; id: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<AuthUser | null>(null);
  private apiUrl = '/api/auth/login';

  constructor(private http: HttpClient) {
    const saved = localStorage.getItem('user');
    if (saved && localStorage.getItem('token')) {
      this.currentUser.set(JSON.parse(saved));
    }
  }

  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(this.apiUrl, credentials).pipe(
      tap((res: any) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify({ nombre: res.nombre, email: res.email, role: res.role, id: res.id }));
        this.currentUser.set({ nombre: res.nombre, email: res.email, role: res.role, id: res.id });
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUser.set(null);
  }

  isLoggedIn() { return !!this.currentUser(); }
  getToken()   { return localStorage.getItem('token'); }
}
