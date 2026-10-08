import { Component } from '@angular/core';
import { Faq_data } from '../../directives/static-data';

@Component({
  imports: [],
  selector: 'app-faq',
  styleUrl: './faq.css',
  templateUrl: './faq.html',
})
export class Faq {
  protected readonly faqs = Faq_data;
}
