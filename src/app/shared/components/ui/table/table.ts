import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-table',
  styleUrl: './table.css',
  templateUrl: './table.html',
})
export class Table {
  header = input.required<string[]>();
  data = input.required<unknown[]>();
}
