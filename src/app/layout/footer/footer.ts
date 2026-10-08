import { Component } from '@angular/core';
import { BrandName } from '../../shared/directives/global-const';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  _brand_name: string = BrandName;
}
