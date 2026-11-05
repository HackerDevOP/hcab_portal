import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AppKeys } from '../../../shared/directives/global-const';
import { AuthStore } from '../../../store/auth-store';
import { decodeJwtToken } from '../../../shared/helpers/auth-jwt';
import { get } from '../../../shared/helpers/storage';

export const roleGuard =
  (allowedRole: string[]): CanActivateFn =>
  (route, state) => {
    const router = inject(Router);
    const authStore = inject(AuthStore);

    // 1. Get role from AuthStore signal or fall back to storage
    const jwt = decodeJwtToken(AppKeys.JWTKey);
    const currentRole = get(AppKeys.LoggedUser);
    const role = currentRole.role

    // 2. Normalize role (handles string or array of roles)
    const roles = Array.isArray(role) ? role : [role];

    // 3. Verify user has at least one of the allowed roles
    const hasPermission = roles.some(
      (role) => role && allowedRole.map((r) => r.toLowerCase()).includes(role.toLowerCase()),
    );

    if (hasPermission) {
      return true;
    }

    // 4. Redirect if unauthorized (send unauthenticated to login, or authenticated to forbidden/dashboard)
    if (!authStore.isAuthenticated()) {
      return router.createUrlTree(['/login']);
    }

    // Redirect to dashboard or an unauthorized access page
    return router.createUrlTree(['/home']);
  };
