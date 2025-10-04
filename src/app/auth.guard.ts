import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService)
  const router = inject(Router)

  console.log('Le guard a été bien appelé !');
  if (authService.isLoggedIn) {
    return true;

  } else {
    router.navigate(['/login']);
    return false;
  }
};
