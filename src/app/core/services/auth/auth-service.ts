import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { IAuth, IAuthRequest } from '../../../shared/models/auth-model';
import { Api_EndPoints, BaseUrl } from '../../../shared/directives/global-const';
import { IUserReq, IUsersRes } from '../../../shared/models/user-model';

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);

  login(obj: IAuthRequest): Observable<IAuth> {
    return this.http.post<IAuth>(BaseUrl + Api_EndPoints.Auth, obj);
  }

  register(obj:IUserReq):Observable<IUsersRes>{
    return this.http.post<IUsersRes>(BaseUrl + Api_EndPoints.Register,obj)
  }
}
