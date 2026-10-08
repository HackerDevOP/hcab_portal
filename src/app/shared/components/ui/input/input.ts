import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-input',
  styleUrl: './input.css',
  templateUrl: './input.html',
})
export class Input {
  inputId = input.required<string>();
  inputType = input.required<string>();
  inputChange = output<string | number>();

  onChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    if (this.inputType() === 'number') {
      this.inputChange.emit(inputElement.valueAsNumber);
    } else {
      this.inputChange.emit(inputElement.value);
    }
  }
}
