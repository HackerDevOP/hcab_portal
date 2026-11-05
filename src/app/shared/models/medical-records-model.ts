import { required, schema } from '@angular/forms/signals';

export interface IMedicalRecordsRes {
  status: boolean;
  result: Result[];
  message: string;
}

export interface Result {
  recordId: string;
  appointmentId: string;
  patientId: string;
  doctorId: string;
  diagnosis: string;
  prescription: string;
  clinicalNotes: string;
  attachmentUrl: string;
  createdAt: string;
  appointment: Appointment;
  doctor: Doctor;
  patient: Patient;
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

export interface IMedicalRecordsReq {
  recordId: string;
  appointmentId: string;
  patientId: string;
  doctorId: string;
  diagnosis: string;
  prescription: string;
  clinicalNotes: string;
  attachmentUrl: string;
}

export const initMedicalRecord: IMedicalRecordsReq = {
  recordId: '',
  appointmentId: '',
  patientId: '',
  doctorId: '',
  diagnosis: '',
  prescription: '',
  clinicalNotes: '',
  attachmentUrl: '',
};

export const medicalRecordSchema = schema<IMedicalRecordsReq>((root) => {
  (required(root.appointmentId, { message: 'Appointment ID is required' }),
    required(root.patientId, { message: 'Patient ID is required' }),
    required(root.doctorId, { message: 'Doctor ID is required' }),
    required(root.diagnosis, { message: 'Diagnosis is required' }),
    required(root.prescription, { message: 'Prescription is required' }),
    required(root.clinicalNotes, { message: 'Clinical notes are required' }));
});
