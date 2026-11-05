import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { UserService } from '../../core/services/user/user-service';
import { DatePipe } from '@angular/common';
import {
  initialUserReq,
  initUserUpdate,
  IUserReq,
  IUsersRes,
  IUserUpdate,
  Result,
  userSchema,
} from '../../shared/models/user-model';
import { form, FormField } from '@angular/forms/signals';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Loading } from '../../shared/components/loading/loading';
import { EmptyState } from '../../shared/components/empty-state/empty-state/empty-state';
import { Toast } from '../../core/services/toast/toast';

@Component({
  imports: [DatePipe, FormField, Loading, EmptyState],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users implements OnInit {
  ngOnInit(): void {
    this.userService.userResource.reload();
  }
  protected readonly userService = inject(UserService);
  protected userModel = signal<IUserReq>(initialUserReq);
  protected userForm = form(this.userModel, userSchema);
  protected destroyRef = inject(DestroyRef);
  protected message = signal<string>('Loading doctors...');
  protected isEdit = signal<boolean>(false);
private toast = inject(Toast)
  protected userModelUpdate = signal<IUserUpdate>(initUserUpdate);
  protected userUpdateForm = form(this.userModelUpdate);

  protected user = computed(()=>{
    if(this.userService.loadUsers().length > 0){
      return true
    }
    return false
  })

  cancel() {
    this.isEdit.set(false);
    this.userModel.set(initialUserReq);
  }

  edit(obj: Result) {
    this.isEdit.set(true);
    this.userModel.set({
      userId: obj.userId,
      email: obj.email,
      password: '',
      firstName: obj.firstName,
      lastName: obj.lastName,
      phoneNumber: obj.phoneNumber,
      role: obj.role,
      isActive: obj.isActive,
    });
  }

  toggleEditMode() {
    this.isEdit.update((prev) => !prev);
    this.onClear()
  }

  update(event: Event) {
    event.preventDefault();
    this.isEdit.set(true);
    if (this.userUpdateForm().valid()) {
      const value = this.userUpdateForm().value();
      ((value.email = this.userModel().email),
        (value.isActive = this.userModel().isActive),
        (value.phoneNumber = this.userModel().phoneNumber),
        (value.role = this.userModel().role),
        (value.userId = this.userModel().userId));

      this.userService
        .update(value, value.userId)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res: IUsersRes) => {
            this.toast.success(res.message)
            this.userService.userResource.reload();
            this.onClear();
          },
          error: (err: HttpErrorResponse) => {
            this.toast.error(err.message)
          },
        });

      // userService$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      //   next: (res: IUsersRes) => {
      //     alert(res.message);
      //     this.userService.userResource.reload();
      //     this.onClear();
      //   },
      //   error: (err: HttpErrorResponse) => {
      //     alert(err.message);
      //   },
      // });
    } else {
      alert('invalid form submit');
    }
  }

  create(event: Event) {
    event.preventDefault();
    if (this.userForm().valid()) {
      const value = this.userForm().value();
      this.userService
        .register(value)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res: IUsersRes) => {
           this.toast.success(res.message)
            this.userService.userResource.reload();
            this.onClear();
          },
          error: (err: HttpErrorResponse) => {
            this.toast.error(err.message)
          },
        });
    } else {
      alert('invalid form submit');
    }
  }

  onClear() {
    this.userModel.set(initialUserReq);
    this.isEdit.set(false);
  }

  updateClear() {
    this.userModelUpdate.set(initUserUpdate);
    this.isEdit.set(false);
  }

  delete(id: string) {
    this.userService
      .delete(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: IUsersRes) => {
          this.toast.success(res.message)
          this.userService.userResource.reload();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message)
        },
      });
  }
}
