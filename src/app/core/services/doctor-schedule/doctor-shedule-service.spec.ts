import { TestBed } from '@angular/core/testing';
import { DoctorSheduleService } from './doctor-shedule-service';

describe('DoctorSheduleService', () => {
  let service: DoctorSheduleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DoctorSheduleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
