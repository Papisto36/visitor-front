import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {

    const user = this.auth.getUser();

    // ❌ Non connecté
    if (!user) {
      this.router.navigate(['/login']);
      return false;
    }

    const allowedRoles = route.data?.['roles'] as string[] | undefined;

    // ✅ Pas de restriction → accès autorisé
    if (!allowedRoles || allowedRoles.length === 0) {
      return true;
    }

    // ✅ Rôle autorisé
    if (allowedRoles.includes(user.role!)) {
      return true;
    }

    // ❌ Rôle non autorisé → redirection safe
    this.router.navigate(['/admin']);
    return false;
  }
}
