// frontend/src/app/app.routes.ts (VERSIÓN FINAL Y CORRECTA CON CLASE Dashboard)

import { Routes } from '@angular/router';

// Importación de Clases y Archivos:
// 1. Usamos el nombre del archivo con .component
import { LoginComponent } from './login/login.component';        
import { RegisterComponent } from './register/register.component';  
// 2. Importamos la CLASE 'Dashboard' directamente
import { Dashboard } from './dashboard/dashboard';               // 👈 ¡SOLUCIÓN FINAL DE DASHBOARD!

// 3. Guardián: ¡Usar el guion!
import { authGuard } from './guards/auth-guard'; 


export const routes: Routes = [
    // 1. Rutas abiertas
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },

    // 2. Ruta PROTEGIDA
    { 
        path: 'dashboard', 
        component: Dashboard, // 👈 USAMOS LA CLASE 'Dashboard'
        canActivate: [authGuard] 
    },

    // 3. Ruta comodín
    { path: '**', redirectTo: 'login' } 
];