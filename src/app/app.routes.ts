import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth/auth-guard';
import { roleGuard } from './core/guards/role/role-guard';

export const routes: Routes = [
  {
    path: '', // Changed from '/' to ''
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login', // Removed leading slash
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'register', // Removed leading slash
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
  },
  {
    path: '', // Removed leading slash
    loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
    canActivate: [authGuard],
    children: [
      {
        path: 'home',
        loadComponent: () => import('./pages/home/home').then((m) => m.Home),
      },
      {
        path: 'appointments', // Removed leading slash
        loadComponent: () =>
          import('./pages/appointments/appointments').then((m) => m.Appointments),
      },
      {
        path: 'doctors', // Removed leading slash
        loadComponent: () => import('./pages/doctors/doctors').then((m) => m.Doctors),
        canActivate: [roleGuard(['Admin', 'Doctor'])],
      },
      {
        path: 'doctor-schedules', // Removed leading slash
        loadComponent: () =>
          import('./pages/doctor-schedules/doctor-schedules').then((m) => m.DoctorSchedules),
        canActivate: [roleGuard(['Admin', 'Doctor'])],
      },
      {
        path: 'medical-records', // Removed leading slash
        loadComponent: () =>
          import('./pages/medical-records/medical-records').then((m) => m.MedicalRecords),
        canActivate: [roleGuard(['Admin', 'Doctor'])],
      },
      {
        path: 'specializations', // Removed leading slash
        loadComponent: () =>
          import('./pages/specializations/specializations').then((m) => m.Specializations),
        canActivate: [roleGuard(['Admin', 'Doctor'])],
      },
      {
        path: 'users', // Removed leading slash
        loadComponent: () => import('./pages/users/users').then((m) => m.Users),
        canActivate: [roleGuard(['Admin'])],
      },
      {
        path: '**',
        loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
      },
    ],
  },
];
