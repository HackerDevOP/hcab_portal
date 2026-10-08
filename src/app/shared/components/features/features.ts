import { Component } from '@angular/core';
import { Features_data } from '../../directives/static-data';

@Component({
  imports: [],
  selector: 'app-features',
  styleUrl: './features.css',
  templateUrl: './features.html',
})
export class Features {
  protected readonly features = Features_data
}
