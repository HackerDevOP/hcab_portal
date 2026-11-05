import { Component, inject, OnInit, signal } from '@angular/core';
import { AppKeys, BrandName } from '../../shared/directives/global-const';
import { Router, RouterLink } from '@angular/router';
import { get, remove } from '../../shared/helpers/storage';
import { AuthStore } from '../../store/auth-store';
import { IJWTResponse } from '../../shared/helpers/auth-jwt';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header implements OnInit {
  _route = inject(Router);
  _brand_name: string = BrandName;
  _isOpen = signal<boolean>(false);
  _loggedUser = signal<IJWTResponse | null>(null);
  protected authStore = inject(AuthStore);

  isOpen() {
    this._isOpen.update((prev) => !prev);
  }

  logout() {
    remove(AppKeys.JWTKey);
    remove(AppKeys.LoggedUser);
    this._route.navigate(['login']);
  }

  ngOnInit(): void {
    this._loggedUser.set(get(AppKeys.LoggedUser));
  }
}
