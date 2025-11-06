// frontend/src/app/dashboard/dashboard.ts (VERSIÓN CON LOGOUT)

import { Component, inject } from '@angular/core'; // Importamos 'inject'
import { Router } from '@angular/router'; // Importamos 'Router'

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard { // La clase se llama solo Dashboard
  private router = inject(Router); // Inyectamos el Router

  logout() {
    // 1. Eliminar el token del almacenamiento local
    localStorage.removeItem('token');
    
    // 2. Redirigir al usuario a la página de login
    alert('Sesión cerrada correctamente.');
    this.router.navigate(['/login']);
  }
}
