import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);
  console.log("guard");
  
  try {
    const admin = localStorage.getItem('user');

    if (admin === 'ADMIN') {
      console.log('valido');
      return true;
    }

    console.log('no valido');
    return router.createUrlTree(['/login']);

  } catch (error) {
    console.error('Error en guard:', error);
    return router.createUrlTree(['/login']);
  }
};
