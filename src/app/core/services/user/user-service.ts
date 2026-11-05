import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { IUserReq, IUsersRes, IUserUpdate } from '../../../shared/models/user-model';
import { Api_EndPoints, BaseUrl } from '../../../shared/directives/global-const';
import { Observable } from 'rxjs';

@Service()
export class UserService {
  private readonly http = inject(HttpClient);

  readonly userResource = httpResource<IUsersRes>(() => BaseUrl + Api_EndPoints.Users);

  loadUsers = computed(() => {
    return this.userResource.value()?.result ?? [];
  });

  register(obj: IUserReq): Observable<IUsersRes> {
    return this.http.post<IUsersRes>(BaseUrl + Api_EndPoints.Users, obj);
  }

  update(obj: IUserUpdate, id: string): Observable<IUsersRes> {
    return this.http.put<IUsersRes>(BaseUrl + Api_EndPoints.Users + `/${id}`, obj);
  }

  delete(id: string): Observable<IUsersRes> {
    return this.http.delete<IUsersRes>(BaseUrl + Api_EndPoints.Users + `/${id}`);
  }
}
