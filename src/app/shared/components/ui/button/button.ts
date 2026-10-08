import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-button',
  styleUrl: './button.css',
  templateUrl: './button.html',
})
export class Button {
  btnClick = output<Event>();
  btnName = input.required<string>();

  onClick(event: Event) {
    event.preventDefault();
    this.btnClick.emit(event);
  }
}
