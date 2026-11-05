import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-loading',
  styleUrl: './loading.css',
  templateUrl: './loading.html',
})
export class Loading {
  readonly message = input<string>('');
  readonly fullScreen = input<boolean>(false);
}
