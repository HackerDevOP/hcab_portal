import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { DoctorSheduleService } from '../../core/services/doctor-schedule/doctor-shedule-service';
import {
  doctorScheduleSchema,
  IDoctorScheduleReq,
  IDoctorScheduleRes,
  initDoctorSchedule,
  Result,
} from '../../shared/models/doctor-schedules-model';
import { form, FormField } from '@angular/forms/signals';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { AppKeys, daysOfWeek } from '../../shared/directives/global-const';
import { Loading } from '../../shared/components/loading/loading';
import { EmptyState } from '../../shared/components/empty-state/empty-state/empty-state';
import { Toast } from '../../core/services/toast/toast';
import { get } from '../../shared/helpers/storage';

@Component({
  imports: [FormField, Loading, EmptyState],
  selector: 'app-doctor-schedules',
  styleUrl: './doctor-schedules.css',
  templateUrl: './doctor-schedules.html',
})
export class DoctorSchedules implements OnInit {
  ngOnInit(): void {
    this.doctorScheduleService.loadDoctorSchedule.reload();
  }
  protected readonly doctorScheduleService = inject(DoctorSheduleService);
  private destroyRef = inject(DestroyRef);
  protected isEdit = signal<boolean>(false);
  protected doctorScheduleModel = signal<IDoctorScheduleReq>(initDoctorSchedule);
  protected doctorScheduleForm = form(this.doctorScheduleModel, doctorScheduleSchema);
  protected daysOfWeek = daysOfWeek;
  protected message = signal<string>('Loading Doctor Schedules...');
  private toast = inject(Toast);
  protected schedule = computed(() => {
    const sche = this.doctorScheduleService.loadDoctorSchedule.value()?.result;
    if (sche?.length! > 0) {
      return true;
    }
    return false;
  });

  protected logged = get(AppKeys.LoggedUser);

  protected scheduleUser = computed(() => {
    const app = this.doctorScheduleService.loadDoctorSchedule.value()?.result;
    if (!app) return [];

    const filter = app?.filter((a) => a.doctorId === this.logged.nameid);

    return this.logged.role === 'Admin' ? app : filter;
  });

  upsert(event: Event) {
    event.preventDefault();
    if (this.doctorScheduleForm().valid()) {
      const value = this.doctorScheduleForm().value();
      const payload = { ...value };
      if (payload.scheduleId || payload.scheduleId?.trim() === '') {
        delete payload.scheduleId;
      }
      const doctorScheduleService$ = this.isEdit()
        ? this.doctorScheduleService.update(value, value.scheduleId!)
        : this.doctorScheduleService.create(payload);

      doctorScheduleService$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res: IDoctorScheduleRes) => {
          this.toast.success(res.message);
          this.doctorScheduleService.loadDoctorSchedule.reload();
          this.clear();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message);
        },
      });
    }
  }
  clear() {
    this.isEdit.set(false);
    this.doctorScheduleModel.set(initDoctorSchedule);
  }
  delete(id: string) {
    this.doctorScheduleService
      .delete(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: IDoctorScheduleRes) => {
          this.toast.success(res.message);
          this.doctorScheduleService.loadDoctorSchedule.reload();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message);
        },
      });
  }
  edit(obj: Result) {
    this.isEdit.set(true);
    this.doctorScheduleModel.set({
      scheduleId: obj.scheduleId,
      doctorId: obj.doctorId,
      dayOfWeek: obj.dayOfWeek,
      startTime: obj.startTime,
      endTime: obj.endTime,
      slotDurationMinutes: obj.slotDurationMinutes,
    });
  }
}
