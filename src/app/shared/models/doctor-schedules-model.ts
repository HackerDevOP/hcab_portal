export interface IDoctorSchetuleRes {
  status: boolean
  result: Result[]
  message: string
}

export interface Result {
  scheduleId: string
  doctorId: string
  dayOfWeek: number
  startTime: string
  endTime: string
  slotDurationMinutes: number
  doctor: Doctor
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
  doctorSchedules: DoctorSchedule[]
  medicalRecords: any[]
  specialization: any
}

export interface DoctorSchedule {
  scheduleId: string
  doctorId: string
  dayOfWeek: number
  startTime: string
  endTime: string
  slotDurationMinutes: number
  doctor: any
}



export interface IDoctorScheduleReq {
  scheduleId: string
  doctorId: string
  dayOfWeek: number
  startTime: string
  endTime: string
  slotDurationMinutes: number
}
