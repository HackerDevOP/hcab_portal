import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { UserService } from '../../core/services/user/user-service';
import { DatePipe } from '@angular/common';
import { initUser, IUserReq, IUsersRes, userSchema } from '../../shared/models/user-model';
import { form, FormField } from '@angular/forms/signals';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [DatePipe, FormField],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users implements OnInit {
  ngOnInit(): void {
    this.userService.userResource.reload();
  }
  protected readonly userService = inject(UserService);
  protected userModel = signal<IUserReq>(initUser);
  protected userForm = form(this.userModel, userSchema);
  protected destroyRef = inject(DestroyRef);

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.userForm().valid()) {
      const value = this.userForm().value();
      this.userService
        .register(value)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res: IUsersRes) => {
            alert(res.message);
            this.userService.userResource.reload();
            this.onClear();
          },
          error: (err: HttpErrorResponse) => {
            alert(err.message);
          },
        });
    }
  }

  onClear() {
    this.userModel.set(initUser);
  }

  delete(id: string) {
    this.userService
      .delete(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: IUsersRes) => {
          alert(res.message);
          this.userService.userResource.reload();
        },
        error: (err: HttpErrorResponse) => {
          alert(err.message);
        },
      });
  }
}
