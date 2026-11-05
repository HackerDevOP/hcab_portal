import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { initialUserReq, IUserReq, IUsersRes, userSchema } from '../../shared/models/user-model';
import { form, FormField } from '@angular/forms/signals';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../core/services/auth/auth-service';
import { ErrorMessage } from '../../shared/components/error-field/error-message';
import { Toast } from '../../core/services/toast/toast';

@Component({
  imports: [RouterLink, FormField, ErrorMessage],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register implements OnInit {
  private authService = inject(AuthService);
  private destroyRef = inject(DestroyRef);
  private router = inject(Router);
  private title = inject(Title);
  ngOnInit(): void {
    this.title.setTitle('Register page');
  }
private toast = inject(Toast)
  protected registerModel = signal<IUserReq>(initialUserReq);
  protected registerForm = form(this.registerModel, userSchema);

  register(event: SubmitEvent) {
    event.preventDefault();
    if (this.registerForm().valid()) {
      const value = this.registerForm().value();
      this.authService
        .register(value)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res: IUsersRes) => {
            this.toast.success(res.message)
            this.router.navigate(['login']);
          },
          error: (err: HttpErrorResponse) => {
            this.toast.error(err.message)
          },
        });
    } else {
      this.registerForm().markAsDirty();
      this.registerForm().markAsTouched();
    }
  }
}
