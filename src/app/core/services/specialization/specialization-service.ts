import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import {
  ISpecializationsReq,
  ISpecializationsRes,
} from '../../../shared/models/specializations-model';
import { Api_EndPoints, BaseUrl } from '../../../shared/directives/global-const';
import { Observable } from 'rxjs';

@Service()
export class SpecializationService {
  private http = inject(HttpClient);

  loadSpecialization = httpResource<ISpecializationsRes>(
    () => BaseUrl + Api_EndPoints.Specializations,
  );

  create(obj: ISpecializationsReq): Observable<ISpecializationsRes> {
    return this.http.post<ISpecializationsRes>(BaseUrl + Api_EndPoints.Specializations, obj);
  }

  update(obj: ISpecializationsReq, id: string): Observable<ISpecializationsRes> {
    return this.http.put<ISpecializationsRes>(
      BaseUrl + Api_EndPoints.Specializations + `/${id}`,
      obj,
    );
  }

  delete(id: string): Observable<ISpecializationsRes> {
    return this.http.delete<ISpecializationsRes>(
      BaseUrl + Api_EndPoints.Specializations + `/${id}`,
    );
  }
}
