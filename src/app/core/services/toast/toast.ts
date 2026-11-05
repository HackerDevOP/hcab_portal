import { Service, signal } from '@angular/core';

export interface IToast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

@Service()
export class Toast {
  private counter = 0;
  readonly toasts = signal<IToast[]>([]);

  success(message: string) {
    this.show(message, 'success');
  }

  error(message: string) {
    this.show(message, 'error');
  }

  info(message: string) {
    this.show(message, 'info');
  }

  warning(message: string) {
    this.show(message, 'warning');
  }

  private show(message: string, type: IToast['type']) {
    const id = ++this.counter;
    const newToast: IToast = { id, message, type };

    // Append new toast
    this.toasts.update((current) => [...current, newToast]);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      this.remove(id);
    }, 4000);
  }

  remove(id: number) {
    this.toasts.update((current) => current.filter((t) => t.id !== id));
  }
}
