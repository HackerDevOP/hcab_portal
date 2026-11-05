import { min, required, schema } from '@angular/forms/signals';

export interface IDoctorScheduleRes {
  status: boolean;
  result: Result[];
  message: string;
}

export interface Result {
  scheduleId: string;
  doctorId: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  slotDurationMinutes: number;
  doctor: Doctor;
}

export interface Doctor {
  doctorId: string;
  specializationId: string;
  licenseNumber: string;
  bio: string;
  consultationFee: number;
  yearsOfExperience: number;
  appointments: any[];
  doctorNavigation: any;
  doctorSchedules: DoctorSchedule[];
  medicalRecords: any[];
  specialization: any;
}

export interface DoctorSchedule {
  scheduleId: string;
  doctorId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  slotDurationMinutes: number;
  doctor: any;
}

export interface IDoctorScheduleReq {
  scheduleId?: string;
  doctorId: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  slotDurationMinutes: number;
}

export const initDoctorSchedule: IDoctorScheduleReq = {
  scheduleId: '',
  doctorId: '',
  dayOfWeek: '',
  startTime: '',
  endTime: '',
  slotDurationMinutes: NaN,
};

export const doctorScheduleSchema = schema<IDoctorScheduleReq>((root) => {
  (required(root.doctorId, { message: 'Doctor ID is required' }),
    required(root.dayOfWeek, { message: 'Day of week is required' }),
    required(root.startTime, { message: 'Start time is required' }),
    required(root.endTime, { message: 'End time is required' }),
    required(root.slotDurationMinutes, { message: 'Slot duration is required' }),
    min(root.slotDurationMinutes, 5, { message: 'Slot duration must be at least 5 minutes' }));
});
