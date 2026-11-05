import { MedicalRecordService } from '../../core/services/medical-record/medical-record-service';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import {
  IMedicalRecordsRes,
  initMedicalRecord,
  medicalRecordSchema,
  Result,
} from '../../shared/models/medical-records-model';
import { form, FormField } from '@angular/forms/signals';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { Loading } from '../../shared/components/loading/loading';
import { EmptyState } from '../../shared/components/empty-state/empty-state/empty-state';
import { Toast } from '../../core/services/toast/toast';

@Component({
  imports: [FormField, Loading, EmptyState],
  selector: 'app-medical-records',
  styleUrl: './medical-records.css',
  templateUrl: './medical-records.html',
})
export class MedicalRecords {
  protected readonly isEdit = signal<boolean>(false);
  protected readonly medicalRecordService = inject(MedicalRecordService);
  protected medicalRecordModel = signal(initMedicalRecord);
  protected medicalRecordForm = form(this.medicalRecordModel, medicalRecordSchema);
  private readonly destroyRef = inject(DestroyRef);
  protected message = signal<string>('Loading Medical Records...');
private toast = inject(Toast)
  protected record = computed(() => {
    const rec = this.medicalRecordService.loadMedicalRecords.value()?.result;
    if (rec?.length! > 0) {
      return true;
    }
    return false;
  });

  upsert(event: Event) {
    event.preventDefault();
    if (this.medicalRecordForm().valid()) {
      const value = this.medicalRecordForm().value();
      const medicalRecordService$ = this.isEdit()
        ? this.medicalRecordService.update(value, value.recordId)
        : this.medicalRecordService.create(value);

      medicalRecordService$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res: IMedicalRecordsRes) => {
          this.toast.success(res.message)
          this.medicalRecordService.loadMedicalRecords.reload();
          this.isEdit.set(false);
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message)
        },
      });
    }
  }

  clear() {
    this.isEdit.set(false);
    this.medicalRecordModel.set(initMedicalRecord);
  }

  edit(obj: Result) {
    this.isEdit.set(true);
    this.medicalRecordModel.set({
      recordId: obj.recordId,
      appointmentId: obj.appointmentId,
      patientId: obj.patientId,
      doctorId: obj.doctorId,
      diagnosis: obj.diagnosis,
      prescription: obj.prescription,
      clinicalNotes: obj.clinicalNotes,
      attachmentUrl: obj.attachmentUrl,
    });
  }

  delete(id: string) {
    this.medicalRecordService
      .delete(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: IMedicalRecordsRes) => {
          this.toast.success(res.message)
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message)
        },
      });
  }
}
