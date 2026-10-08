import { HttpInterceptorFn } from '@angular/common/http';
import { get } from '../../../shared/helpers/storage';
import { AppKeys } from '../../../shared/directives/global-const';

export const jwtInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const jwtKey = get(AppKeys.JWTKey);
  const token = jwtKey;

  if (token) {
    const clonedHeader = req.clone({
      setHeaders: { Authorization: `Bearer ${token.accessToken}` },
    });

    return next(clonedHeader);
  }
  return next(req);
};
