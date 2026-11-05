import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IDoctorScheduleReq, IDoctorScheduleRes } from '../../../shared/models/doctor-schedules-model';
import { Api_EndPoints, BaseUrl } from '../../../shared/directives/global-const';
import { Observable } from 'rxjs';

@Service()
export class DoctorSheduleService {
  private http = inject(HttpClient);

  loadDoctorSchedule = httpResource<IDoctorScheduleRes>(
    () => BaseUrl + Api_EndPoints.DoctorSchedules,
  );

  create(obj: Omit<IDoctorScheduleReq, 'scheduleId'>): Observable<IDoctorScheduleRes> {
    return this.http.post<IDoctorScheduleRes>(BaseUrl + Api_EndPoints.DoctorSchedules, obj);
  }

  update(obj: IDoctorScheduleReq, id: string): Observable<IDoctorScheduleRes> {
    return this.http.put<IDoctorScheduleRes>(
      BaseUrl + Api_EndPoints.DoctorSchedules + `/${id}`,
      obj,
    );
  }

  delete(id: string): Observable<IDoctorScheduleRes> {
    return this.http.delete<IDoctorScheduleRes>(BaseUrl + Api_EndPoints.DoctorSchedules + `/${id}`);
  }
}
