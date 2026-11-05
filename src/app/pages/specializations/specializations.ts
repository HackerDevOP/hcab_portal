import { Component, inject, signal, DestroyRef, OnInit, computed } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import {
  initSpecialization,
  ISpecializationsReq,
  ISpecializationsRes,
  Result,
} from '../../shared/models/specializations-model';
import { SpecializationService } from '../../core/services/specialization/specialization-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { Loading } from '../../shared/components/loading/loading';
import { EmptyState } from '../../shared/components/empty-state/empty-state/empty-state';
import { Toast } from '../../core/services/toast/toast';

@Component({
  imports: [FormField, Loading, EmptyState],
  selector: 'app-specializations',
  styleUrl: './specializations.css',
  templateUrl: './specializations.html',
})
export class Specializations implements OnInit {
  protected specializationModel = signal<ISpecializationsReq>(initSpecialization);
  protected readonly specializationForm = form(this.specializationModel);
  protected readonly specializationService = inject(SpecializationService);
  protected readonly isEdit = signal<boolean>(false);
  private destroyRef = inject(DestroyRef);
  protected message = signal<string>('Loading Specialization...');
private toast = inject(Toast)
  protected speciatization = computed(() => {
    const spe = this.specializationService.loadSpecialization.value()?.result;
    if (spe?.length! > 0) {
      return true;
    }
    return false;
  });

  upsert(event: Event) {
    event.preventDefault();
    if (this.specializationForm().valid()) {
      const value = this.specializationForm().value();
      const specialization$ = this.isEdit()
        ? this.specializationService.update(value, value.specializationId)
        : this.specializationService.create(value);

      specialization$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res: ISpecializationsRes) => {
          this.specializationService.loadSpecialization.reload();
          this.toast.success(res.message)
          console.log(this.specializationForm().value());
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message)
        },
      });
    }
  }

  edit(obj: Result) {
    this.isEdit.set(true);
    this.specializationModel.set({
      specializationId: obj.specializationId,
      name: obj.name,
      description: obj.description,
    });
  }

  delete(id: string) {
    this.specializationService
      .delete(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: ISpecializationsRes) => {
          this.toast.success(res.message)
          this.specializationService.loadSpecialization.reload();
          this.clear();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message)
        },
      });
  }

  clear() {
    this.isEdit.set(false);
    this.specializationModel.set(initSpecialization);
  }

  ngOnInit(): void {
    this.specializationService.loadSpecialization.reload();
  }
}
