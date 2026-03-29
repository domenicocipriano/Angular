import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { Auth } from './auth';

export const authchildGuard: CanActivateChildFn = (childRoute, state) => {
  const authService = inject(Auth);
  const router = inject(Router);
  
 if (authService.isAdminUser()){
    return true;
 }else{
    router.navigate(['/notfound']);
    return false;
 }
    
};
