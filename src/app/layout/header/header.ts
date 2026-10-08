import { Component, inject, signal } from '@angular/core';
import { AppKeys, BrandName } from '../../shared/directives/global-const';
import { Router, RouterLink } from '@angular/router';
import { remove } from '../../shared/helpers/storage';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  _route = inject(Router);
  _brand_name: string = BrandName;
  _isOpen = signal<boolean>(false);

  isOpen() {
    this._isOpen.update((prev) => !prev);
  }

  logout() {
    remove(AppKeys.JWTKey);
    this._route.navigate(['login']);
  }
}
