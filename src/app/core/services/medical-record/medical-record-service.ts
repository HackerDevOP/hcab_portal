import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import {
  IMedicalRecordsReq,
  IMedicalRecordsRes,
} from '../../../shared/models/medical-records-model';
import { Api_EndPoints, BaseUrl } from '../../../shared/directives/global-const';
import { Observable } from 'rxjs';

@Service()
export class MedicalRecordService {
  private http = inject(HttpClient);

  loadMedicalRecords = httpResource<IMedicalRecordsRes>(
    () => BaseUrl + Api_EndPoints.MedicalRecords,
  );

  create(obj: IMedicalRecordsReq): Observable<IMedicalRecordsRes> {
    return this.http.post<IMedicalRecordsRes>(BaseUrl + Api_EndPoints.MedicalRecords, obj);
  }

  update(obj: IMedicalRecordsReq, id: string): Observable<IMedicalRecordsRes> {
    return this.http.put<IMedicalRecordsRes>(
      BaseUrl + Api_EndPoints.MedicalRecords + `/${id}`,
      obj,
    );
  }

  delete(id: string): Observable<IMedicalRecordsRes> {
    return this.http.delete<IMedicalRecordsRes>(BaseUrl + Api_EndPoints.MedicalRecords + `/${id}`);
  }
}
