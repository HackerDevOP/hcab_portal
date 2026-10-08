export const BaseUrl =
  'https://healthcareappointmentbookingportalapi-dvcuaqb6a3bwhha7.westus3-01.azurewebsites.net/api';

export const Api_EndPoints = {
  Appointments: '/Appointments',
  Auth: '/Auth/login',
  Doctors: '/Doctors',
  DoctorSchedules: '/DoctorSchedules',
  MedicalRecords: '/MedicalRecords',
  Specializations: '/Specializations',
  Users: '/Users',
};

export const Status = {
  Pending: 'Pending',
  Confirmed: 'Confirmed',
  Completed: 'Completed',
  Cancelled: 'Cancelled',
  Rescheduled: 'Rescheduled',
};

export const Role = {
  Patient: 'Patient',
  Doctor: 'Doctor',
  Admin: 'Admin',
};

export const BrandName = 'HAB Portal';

export const AppKeys = {
  JWTKey: 'jwtToken',
  LoggedUser: 'loggedUser',
};

export const SpecializationHeader = ['Specialization', 'Description', 'Actions'];

export const UserHeader = ['User', 'Contact', 'Role', 'Actions'];
