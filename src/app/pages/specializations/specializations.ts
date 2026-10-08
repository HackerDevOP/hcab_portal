import { Component, inject, signal, DestroyRef, OnInit } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import {
  initSpecialization,
  ISpecializationsReq,
  ISpecializationsRes,
} from '../../shared/models/specializations-model';
import { SpecializationService } from '../../core/services/specialization/specialization-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [FormField],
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
          alert(res.message);
        },
        error: (err: HttpErrorResponse) => {
          alert(err.message);
        },
      });
    }
  }

  ngOnInit(): void {
    this.specializationService.loadSpecialization.reload();
  }
}
