export const BaseUrl =
  'https://localhost:7222/api';

export const Api_EndPoints = {
  Appointments: '/Appointments',
  Auth: '/Auth/login',
  Register:'/Auth/Register',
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

export const daysOfWeek = [
  { value: 1, label: 'Monday (1)' },
  { value: 2, label: 'Tuesday (2)' },
  { value: 3, label: 'Wednesday (3)' },
  { value: 4, label: 'Thursday (4)' },
  { value: 5, label: 'Friday (5)' },
  { value: 6, label: 'Saturday (6)' },
  { value: 0, label: 'Sunday (0)' },
];
