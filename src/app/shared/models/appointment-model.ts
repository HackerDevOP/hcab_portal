import { required, schema } from '@angular/forms/signals';
import { Status } from '../directives/global-const';

export interface IAppointmentRes {
  status: boolean;
  result: Result[];
  message: string;
}

export interface Result {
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
  doctor: Doctor;
  medicalRecord: MedicalRecord;
  patient: Patient;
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
  doctorSchedules: any[];
  medicalRecords: any[];
  specialization: any;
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

export interface Patient {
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

export interface IAppointmentReq {
  appointmentId?: string;
  patientId: string;
  doctorId: string;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  status: string;
}

export const initAppointment: IAppointmentReq = {
  appointmentId: '',
  patientId: '',
  doctorId: '',
  appointmentDate: '',
  startTime: '',
  endTime: '',
  status: Status.Pending,
};

export const appointmentSchema = schema<IAppointmentReq>((root) => {
  (required(root.patientId, { message: 'Patient is required' }),
    required(root.doctorId, { message: 'Doctor is required' }),
    required(root.appointmentDate, { message: 'Appointment date is required' }),
    required(root.startTime, { message: 'Start time is required' }),
    required(root.endTime, { message: 'End time is required' }));
});
