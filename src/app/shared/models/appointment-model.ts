export interface IAppointmentRes {
  status: boolean
  result: Result[]
  message: string
}

export interface Result {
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
  doctor: Doctor
  medicalRecord: MedicalRecord
  patient: Patient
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

export interface MedicalRecord {
  recordId: string
  appointmentId: string
  patientId: string
  doctorId: string
  diagnosis: string
  prescription: string
  clinicalNotes: string
  attachmentUrl: string
  createdAt: string
  appointment: any
  doctor: any
  patient: any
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


export interface IAppointmentReq {
  appointmentId: string
  patientId: string
  doctorId: string
  appointmentDate: string
  startTime: string
  endTime: string
}
