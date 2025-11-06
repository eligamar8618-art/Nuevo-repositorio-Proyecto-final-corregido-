// frontend/src/app/register/register.component.ts

import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; 
import { AuthService } from '../services/auth.service'; // Ruta para salir de la carpeta register/ y entrar a services/

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html', // Asumiendo que el HTML se llama register.html
  styleUrl: './register.css'
})
export class RegisterComponent { // 👈 ¡CLAVE! El nombre de la clase DEBE ser este.
  title = 'Registro de Usuario';
  registerForm: FormGroup;
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      alert('Por favor, completa todos los campos correctamente.');
      return;
    }

    this.authService.register(this.registerForm.value).subscribe({
      next: (res) => {
        console.log('¡Registro exitoso!', res);
        alert('¡Registro exitoso! Token recibido: ' + res.token.substring(0, 15) + '...');
        this.registerForm.reset(); 
        // Después del registro exitoso, redirigir al login
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Error durante el registro:', err);
        alert('Error en el registro: ' + (err.error?.msg || 'Error de conexión'));
      }
    });
  }
}
