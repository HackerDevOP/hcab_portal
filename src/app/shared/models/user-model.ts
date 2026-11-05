import { maxLength, minLength, required, schema } from '@angular/forms/signals';

export interface IUsersRes {
  status: boolean;
  result: Result[];
  message: string;
}

export interface Result {
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  appointments: Appointment[];
  doctor?: Doctor;
  medicalRecords: MedicalRecord[];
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

export interface IUserReq extends IUserUpdate {
  userId: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  role: 'Patient' | 'Doctor' | 'Admin' | string;
}

export const initialUserReq: IUserReq={
  userId: '',
  email: '',
  password: '',
  firstName: '',
  lastName: '',
  phoneNumber: '',
  role: 'Patient',
  isActive: false
}

export const initUserUpdate: IUserUpdate = {
  isActive: false,
  userId: '',
  email: '',
  phoneNumber: '',
  role:''
};

export interface IUserUpdate{
  isActive: boolean;
  userId: string;
  email: string;
  phoneNumber: string;
  role:string;
}

export const userUpdateSchema = schema<IUserUpdate>((root)=>{
  required(root.isActive, {message:'Required'}),
  required(root.userId, {message:'Required'})
  required(root.email, {message:'Required'})
  required(root.phoneNumber, {message:'Required'})
})

export const userSchema = schema<IUserReq>((root) => {
  (required(root.email, { message: 'E-mail is required' }),
    required(root.password, { message: 'Password is required' }),
    minLength(root.password, 6, { message: 'Password should be 6 character' }),
    required(root.firstName, { message: 'First name is required' }),
    required(root.lastName, { message: 'Last name is required' }),
    required(root.phoneNumber, { message: 'Phone number is required' }),
    minLength(root.phoneNumber, 10, { message: 'Phone number should be 10 digit' }),
    maxLength(root.phoneNumber, 10, { message: 'Phone number should be 10 digit' }));
});
