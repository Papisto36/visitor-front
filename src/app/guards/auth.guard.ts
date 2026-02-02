import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export const AuthGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // 🔓 Autoriser toujours la page login
  if (state.url === '/login') {
    return true;
  }

  // ✅ Autorisé si connecté
  if (authService.isLoggedIn()) {
    return true;
  }

  // ❌ Sinon redirection login
  return router.parseUrl('/login');
};
