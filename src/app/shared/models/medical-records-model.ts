export interface IMedicalRecordsRes {
  status: boolean
  result: Result[]
  message: string
}

export interface Result {
  recordId: string
  appointmentId: string
  patientId: string
  doctorId: string
  diagnosis: string
  prescription: string
  clinicalNotes: string
  attachmentUrl: string
  createdAt: string
  appointment: Appointment
  doctor: Doctor
  patient: Patient
}

export interface Appointment {
  appointmentId: string
  patientId: string
  doctorId: string
  appointmentDate: string
  startTime: string
  endTime: string
  status: string
  cancellationToken: string
  createdAt: string
  updatedAt: string
  doctor: any
  medicalRecord: any
  patient: any
}

export interface Doctor {
  doctorId: string
  specializationId: string
  licenseNumber: string
  bio: string
  consultationFee: number
  yearsOfExperience: number
  appointments: any[]
  doctorNavigation: any
  doctorSchedules: any[]
  medicalRecords: any[]
  specialization: any
}

export interface Patient {
  userId: string
  email: string
  firstName: string
  lastName: string
  phoneNumber: string
  role: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  appointments: any[]
  doctor: any
  medicalRecords: any[]
}


export interface IMedicalRecordsReq {
  recordId: string
  appointmentId: string
  patientId: string
  doctorId: string
  diagnosis: string
  prescription: string
  clinicalNotes: string
  attachmentUrl: string
}
