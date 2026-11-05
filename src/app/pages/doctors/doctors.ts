import { Component, computed, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { DoctorService } from '../../core/services/doctor/doctor-service';
import {
  Doctor,
  doctorSchema,
  IDoctorReq,
  IDoctorRes,
  initDoctor,
} from '../../shared/models/doctor-model';
import { form, FormField } from '@angular/forms/signals';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { CurrencyPipe } from '@angular/common';
import { SpecializationService } from '../../core/services/specialization/specialization-service';
import { ErrorMessage } from '../../shared/components/error-field/error-message';
import { Loading } from '../../shared/components/loading/loading';
import { decodeJwtToken } from '../../shared/helpers/auth-jwt';
import { AppKeys } from '../../shared/directives/global-const';
import { UserService } from '../../core/services/user/user-service';
import { EmptyState } from '../../shared/components/empty-state/empty-state/empty-state';
import { Toast } from '../../core/services/toast/toast';

@Component({
  imports: [FormField, CurrencyPipe, ErrorMessage, Loading, EmptyState],
  selector: 'app-doctors',
  styleUrl: './doctors.css',
  templateUrl: './doctors.html',
})
export class Doctors implements OnInit {
  protected doctorService = inject(DoctorService);
  private userService = inject(UserService);
  protected doctorModel = signal<IDoctorReq>(initDoctor);
  protected doctorForm = form(this.doctorModel, doctorSchema);
  protected isEdit = signal<boolean>(false);
  private destroyRef = inject(DestroyRef);
  protected specializationService = inject(SpecializationService);
  protected message = signal<string>('Loading Doctors...');
  protected userEmailId = signal<string>('');
  private toast = inject(Toast);
  protected logged = decodeJwtToken(AppKeys.JWTKey);

  protected searchUser = computed(() => {
    const email = this.userEmailId().trim().toLocaleLowerCase();
    if (!email) return null;

    const user_resource = this.userService.loadUsers();
    return user_resource.find((u) => u.email.toLocaleLowerCase() === email) ?? null;
  });

  protected doctor = computed(() => {
    const doc = this.doctorService.loadDoctors.value()?.result;
    return doc?.length! > 0 ? true : false;
  });

  protected foundUserId = computed(() => {
    return this.searchUser()?.userId ?? this.doctorModel().doctorId;
  });

  clear() {
    this.isEdit.set(false);
    this.doctorModel.set(initDoctor);
  }

  delete(id: string) {
    this.doctorService
      .delete(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: IDoctorRes) => {
          this.toast.success(res.message);
          this.doctorService.loadDoctors.reload();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message);
        },
      });
  }

  edit(obj: Doctor) {
    this.isEdit.set(true);
    this.doctorModel.set({
      doctorId: obj.doctorId,
      specializationId: obj.specializationId,
      licenseNumber: obj.licenseNumber,
      consultationFee: obj.consultationFee,
    });
  }

  constructor() {
    // 4. Automatically syncs foundUserId directly into the signal form field
    effect(() => {
      const id = this.foundUserId();
      // Updates the formField signal directly, or clears it if no match
      this.doctorModel.update((prev) => ({
          ...prev,
          doctorId: id,
        }));
    });
  }

  upsert(event: Event) {
    event.preventDefault();
    if (this.doctorForm().valid()) {
      const value = this.doctorForm().value();
      value.doctorId = this.foundUserId();
      const doctorService$ = this.isEdit()
        ? this.doctorService.update(value, value.doctorId)
        : this.doctorService.create(value);

      doctorService$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res: IDoctorRes) => {
          this.toast.success(res.message);
          this.doctorService.loadDoctors.reload();
          this.clear();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message);
        },
      });
    } else {
      this.doctorForm().markAsDirty();
      this.doctorForm().markAsTouched();
    }
  }

  ngOnInit(): void {
    this.doctorService.loadDoctors.reload();
    this.specializationService.loadSpecialization.reload();
  }
}
