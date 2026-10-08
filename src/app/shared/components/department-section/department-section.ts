import { Component } from '@angular/core';
import { Department_data } from '../../directives/static-data';

@Component({
  imports: [],
  selector: 'app-department-section',
  styleUrl: './department-section.css',
  templateUrl: './department-section.html',
})
export class DepartmentSection {
  protected readonly departments = Department_data;
}
