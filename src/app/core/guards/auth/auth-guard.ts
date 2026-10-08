import { CanActivateFn, Router } from '@angular/router';
import { get } from '../../../shared/helpers/storage';
import { AppKeys } from '../../../shared/directives/global-const';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const jwtKey = get(AppKeys.JWTKey);
  const router = inject(Router);
  if (jwtKey) {
    return true;
  }
  return router.createUrlTree(['/login']);
};
