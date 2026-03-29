import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(Auth);
  if (authService.isAutenticated()) {
    return true;
  }else{
    router.navigate(['/']);
    return false;
  }

};
