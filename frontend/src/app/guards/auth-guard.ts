// frontend/src/app/guards/auth-guard.ts

import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // 1. Obtener el token del localStorage
  const token = localStorage.getItem('token');

  if (token) {
    // 2. Si hay token, permite el acceso
    return true;
  } else {
    // 3. Si NO hay token, redirige al login y niega el acceso
    alert('Acceso denegado. Por favor, inicie sesión.');
    router.navigate(['/login']);
    return false;
  }
};