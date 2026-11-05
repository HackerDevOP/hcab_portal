import { AuthService } from './../core/services/auth/auth-service';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { signalStore, withState, withMethods, withComputed, patchState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap, catchError, of } from 'rxjs';
import { IAuth, IAuthRequest } from '../shared/models/auth-model';
import { remove, set } from '../shared/helpers/storage';
import { AppKeys } from '../shared/directives/global-const';
import { decodeJwtToken } from '../shared/helpers/auth-jwt';
import { Toast } from '../core/services/toast/toast';
import { HttpErrorResponse } from '@angular/common/http';

export interface AuthState {
  user: IAuth | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isLoading: false,
  error: null,
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ user }) => ({
    // Computed signal to easily check if user is logged in
    isAuthenticated: () => !!user(),
  })),
  withMethods((store, authService = inject(AuthService), toast = inject(Toast), router = inject(Router)) => ({
    login: rxMethod<IAuthRequest>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        switchMap((credentials) =>
          authService.login(credentials).pipe(
            tap((authResponse: IAuth) => {
              // 1. Persist token if needed (e.g., localStorage)
              // localStorage.setItem('token', authResponse.token);
              const userInfo = decodeJwtToken(authResponse.result.accessToken);
              set(AppKeys.JWTKey, authResponse.result);
              if (userInfo) {
                set(AppKeys.LoggedUser, userInfo);
              }

              // 2. Update store state
              patchState(store, {
                user: authResponse,
                isLoading: false,
                error: null,
              });
              toast.success(authResponse.message)
              router.navigate(['/home']);
            }),
            catchError((err:HttpErrorResponse) => {
              const errorMessage = err.error?.message || err.message || 'Login failed';
              patchState(store, {
                isLoading: false,
                error: errorMessage,
              });
              toast.error(err.message)
              return of(null);
            }),
          ),
        ),
      ),
    ),

    logout() {
      remove(AppKeys.JWTKey);
      remove(AppKeys.LoggedUser);
      patchState(store, initialState);
      router.navigate(['/login']);
    },
  })),
);
