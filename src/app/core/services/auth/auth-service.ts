import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { IAuth, IAuthRequest } from '../../../shared/models/auth-model';
import { Api_EndPoints, BaseUrl } from '../../../shared/directives/global-const';

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);

  login(obj: IAuthRequest): Observable<IAuth> {
    return this.http.post<IAuth>(BaseUrl + Api_EndPoints.Auth, obj);
  }
}
