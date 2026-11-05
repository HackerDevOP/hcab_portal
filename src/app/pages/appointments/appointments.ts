import {
  appointmentSchema,
  IAppointmentRes,
  Result,
} from './../../shared/models/appointment-model';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { ErrorMessage } from '../../shared/components/error-field/error-message';
import { IAppointmentReq, initAppointment } from '../../shared/models/appointment-model';
import { form, FormField } from '@angular/forms/signals';
import { AppointmentService } from '../../core/services/appointment/appointment-service';
import { DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { DoctorService } from '../../core/services/doctor/doctor-service';
import { Loading } from '../../shared/components/loading/loading';
import { decodeJwtToken } from '../../shared/helpers/auth-jwt';
import { AppKeys } from '../../shared/directives/global-const';
import { get } from '../../shared/helpers/storage';
import { EmptyState } from '../../shared/components/empty-state/empty-state/empty-state';
import { Toast } from '../../core/services/toast/toast';

@Component({
  imports: [ErrorMessage, FormField, DatePipe, Loading, EmptyState],
  selector: 'app-appointments',
  styleUrl: './appointments.css',
  templateUrl: './appointments.html',
})
export class Appointments implements OnInit {
  protected appointmentService = inject(AppointmentService);
  protected appointmentModel = signal<IAppointmentReq>(initAppointment);
  protected appointmentForm = form(this.appointmentModel, appointmentSchema);
  private destroyRef = inject(DestroyRef);
  protected isEdit = signal<boolean>(false);
  protected doctorService = inject(DoctorService);
  protected message = signal<string>('Loading Appointments...');
  protected doctorId = signal<string | null>(null);
  private toast = inject(Toast);
  protected loggedUser = decodeJwtToken(AppKeys.JWTKey);
  protected logged = get(AppKeys.LoggedUser);

  protected appointment = computed(() => {
    const app = this.appointmentService.loadAppointments.value()?.result;
    if (app?.length! > 0) {
      return true;
    }
    return false;
  });

  protected appUser = computed(() => {
    const app = this.appointmentService.loadAppointments.value()?.result;
    if (!app) return [];

    const filter = app?.filter(
      (a) => a.patientId === this.logged.nameid || a.doctorId === this.logged.nameid,
    );

    return this.logged.role === "Admin" ? app : filter;
  });

  ngOnInit(): void {
    this.appointmentService.loadAppointments.reload();
    this.doctorService.loadDoctors.reload();
    console.log(this.appUser(), this.logged, this.loggedUser)
  }

  cancel() {
    this.isEdit.set(false);
    this.appointmentModel.set(initAppointment);
  }

  upsert(event: Event) {
    event.preventDefault();
    if (this.appointmentForm().valid()) {
      const value = this.appointmentForm().value();
      const payload = { ...value };
      payload.patientId = this.logged.nameid;
      if (payload.appointmentId || payload.appointmentId?.trim() === '') {
        delete payload.appointmentId;
      }
      const appointmentService$ = this.isEdit()
        ? this.appointmentService.update(value, value.appointmentId!)
        : this.appointmentService.create(payload);

      appointmentService$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res: IAppointmentRes) => {
          this.toast.success(res.message);
          this.appointmentService.loadAppointments.reload();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message);
        },
      });
    } else {
      this.appointmentForm().markAsDirty();
      this.appointmentForm().markAsTouched();
    }
  }

  delete(id: string) {
    this.appointmentService
      .delete(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: IAppointmentRes) => {
          this.toast.success(res.message);
          this.appointmentService.loadAppointments.reload();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.success(err.message);
        },
      });
  }

  edit(obj: Result) {
    this.isEdit.set(true);
    this.appointmentModel.set({
      appointmentId: obj.appointmentId,
      patientId: obj.patientId,
      doctorId: obj.doctorId,
      appointmentDate: obj.appointmentDate,
      startTime: obj.startTime,
      endTime: obj.endTime,
      status: obj.status,
    });
  }
}
