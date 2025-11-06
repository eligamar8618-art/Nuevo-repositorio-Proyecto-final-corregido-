// frontend/src/app/login/login.component.ts

import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; 
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common'; // Necesario para *ngIf

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule], // Incluimos CommonModule
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  title = 'Iniciar Sesión';
  loginForm: FormGroup;
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      alert('Por favor, ingresa un email y contraseña válidos.');
      return;
    }

    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        // 1. Guardar el token de sesión
        localStorage.setItem('token', res.token); 

        alert('¡Bienvenido! Token de sesión recibido: ' + res.token.substring(0, 15) + '...');
        this.loginForm.reset(); 
        
        // 2. Redirigir al usuario a la página protegida (Dashboard)
        this.router.navigate(['/dashboard']); 
      },
      error: (err) => {
        console.error('Error durante el login:', err);
        // Usamos err.error?.msg si el backend envía un mensaje específico
        alert('Error en el login: ' + (err.error?.msg || 'Error de conexión')); 
      }
    });
  }
}
