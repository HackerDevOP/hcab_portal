import { inject, Service } from '@angular/core';
import { Api_EndPoints, BaseUrl } from '../../../shared/directives/global-const';
import { HttpClient, httpResource } from '@angular/common/http';
import { IAppointmentReq, IAppointmentRes } from '../../../shared/models/appointment-model';
import { Observable } from 'rxjs';

@Service()
export class AppointmentService {
  private http = inject(HttpClient);
  private path = BaseUrl + Api_EndPoints.Appointments;

  loadAppointments = httpResource<IAppointmentRes>(() => this.path);

  create(obj: IAppointmentReq): Observable<IAppointmentRes> {
    return this.http.post<IAppointmentRes>(this.path, obj);
  }

  update(obj: IAppointmentReq, id: string): Observable<IAppointmentRes> {
    return this.http.put<IAppointmentRes>(this.path + `/${id}`, obj);
  }

  delete(id: string): Observable<IAppointmentRes> {
    return this.http.delete<IAppointmentRes>(this.path + `/${id}`);
  }
}
