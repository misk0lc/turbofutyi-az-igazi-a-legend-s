import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Auth Guard - csak bejelentkezett felhasználók férhetnek hozzá
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Ha be van jelentkezve, engedjük tovább
  if (authService.isLoggedIn()) {
    return true;
  }

  // Ha nincs bejelentkezve, átirányítjuk a login oldalra
  router.navigate(['/login']);
  return false;
};
