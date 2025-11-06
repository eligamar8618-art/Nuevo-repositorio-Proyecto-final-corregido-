// frontend/src/app/services/auth.service.ts

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Asegúrate de que esta URL sea 100% correcta
  private apiUrl = 'http://localhost:3000/api/auth'; // 👈 URL CLAVE

  private http = inject(HttpClient);

  // Lógica de Registro
  register(userData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, userData);
  }

  // Lógica de Login
  login(userData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, userData); // Endpoint /login
  }
}