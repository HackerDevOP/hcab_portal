import { Component, inject } from '@angular/core';
import { Toast } from '../../../../core/services/toast/toast';

@Component({
  imports: [],
  selector: 'app-toast-container',
  styleUrl: './toast-container.css',
  templateUrl: './toast-container.html',
})
export class ToastContainer {
  readonly toastService = inject(Toast);
}
