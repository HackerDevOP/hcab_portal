import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth/auth-service';
import { authSchema, IAuth, IAuthRequest, initAuth } from '../../shared/models/auth-model';
import { form, FormField } from '@angular/forms/signals';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { set } from '../../shared/helpers/storage';
import { AppKeys } from '../../shared/directives/global-const';

@Component({
  imports: [RouterLink, FormField],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit {
  private authService = inject(AuthService);
  private title = inject(Title);
  private destroyRef = inject(DestroyRef);
  private route = inject(Router);

  protected authModel = signal<IAuthRequest>(initAuth);

  protected authForm = form(this.authModel, authSchema);

  onLogin(event: Event) {
    event.preventDefault();
    if (this.authForm().value()) {
      const value = this.authForm().value();
      this.authService
        .login(value)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res: IAuth) => {
            set(AppKeys.JWTKey, res.result);
            alert(res.message);
            this.route.navigateByUrl("home");
          },
          error: (err: HttpErrorResponse) => {
            console.error(err.message);
          },
        });
    } else {
      alert('invalid form');
    }
  }

  ngOnInit(): void {
    this.title.setTitle('Login page');
  }
}
