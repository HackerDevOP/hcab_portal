import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IDoctorReq, IDoctorRes } from '../../../shared/models/doctor-model';
import { Api_EndPoints, BaseUrl } from '../../../shared/directives/global-const';
import { Observable } from 'rxjs';

@Service()
export class DoctorService {
  private http = inject(HttpClient);
  private path = BaseUrl + Api_EndPoints.Doctors;

  loadDoctors = httpResource<IDoctorRes>(() => this.path);

  create(obj: IDoctorReq): Observable<IDoctorRes> {
    return this.http.post<IDoctorRes>(this.path, obj);
  }

  update(obj: IDoctorReq, id: string): Observable<IDoctorRes> {
    return this.http.put<IDoctorRes>(this.path + `/${id}`, obj);
  }

  delete(id: string): Observable<IDoctorRes> {
    return this.http.delete<IDoctorRes>(this.path + `/${id}`);
  }
}
