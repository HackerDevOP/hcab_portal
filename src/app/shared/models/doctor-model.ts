import { min, minLength, required, schema } from '@angular/forms/signals';

export interface IDoctorRes {
  status: boolean;
  result: Doctor[];
  message: string;
}

export interface Doctor {
  doctorId: string;
  specializationId: string;
  licenseNumber: string;
  consultationFee: number;
  appointments: Appointment[];
  doctorNavigation: DoctorNavigation;
  doctorSchedules: DoctorSchedule[];
  medicalRecords: MedicalRecord[];
  specialization: Specialization;
}

export interface Appointment {
  appointmentId: string;
  patientId: string;
  doctorId: string;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  status: string;
  cancellationToken: string;
  createdAt: string;
  updatedAt: string;
  doctor: any;
  medicalRecord: any;
  patient: any;
}

export interface DoctorNavigation {
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  appointments: any[];
  doctor: any;
  medicalRecords: any[];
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

export interface MedicalRecord {
  recordId: string;
  appointmentId: string;
  patientId: string;
  doctorId: string;
  diagnosis: string;
  prescription: string;
  clinicalNotes: string;
  attachmentUrl: string;
  createdAt: string;
  appointment: any;
  doctor: any;
  patient: any;
}

export interface Specialization {
  specializationId: string;
  name: string;
  description: string;
  doctors: any[];
}

export interface IDoctorReq {
  doctorId: string;
  specializationId: string;
  licenseNumber: string;
  consultationFee: number;
}

export const initDoctor: IDoctorReq = {
  doctorId: '',
  specializationId: '',
  licenseNumber: '',
  consultationFee: NaN,
};

export const doctorSchema = schema<IDoctorReq>((root) => {
  (required(root.specializationId, { message: 'Specialization is required' }),
    required(root.licenseNumber, { message: 'License number is required' }),
    minLength(root.licenseNumber, 3, { message: 'License number must be at least 3 characters' }),
    required(root.consultationFee, { message: 'Consultation fee is required' }),
    min(root.consultationFee, 0, { message: 'Consultation fee cannot be negative' }));
});
