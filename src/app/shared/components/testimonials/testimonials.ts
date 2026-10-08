import { Component } from '@angular/core';
import { Testimonials_data } from '../../directives/static-data';

@Component({
  imports: [],
  selector: 'app-testimonials',
  styleUrl: './testimonials.css',
  templateUrl: './testimonials.html',
})
export class Testimonials {
  protected readonly testimonials = Testimonials_data;
}
