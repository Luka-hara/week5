import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

// Checks whether a user is currently logged in (i.e. something is saved
// in localStorage under 'currentUser'). If not, redirect to the login page.
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  const currentUser = localStorage.getItem('currentUser');

  if (currentUser) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
