export interface IDoctorRes {
  status: boolean;
  result: Doctor[];
  message: string;
}

export interface Doctor {
  doctorId: string;
  specializationId: string;
  licenseNumber: string;
  bio: string;
  consultationFee: number;
  yearsOfExperience: number;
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
  doctorId: string
  specializationId: string
  licenseNumber: string
  bio: string
  consultationFee: number
  yearsOfExperience: number
}
