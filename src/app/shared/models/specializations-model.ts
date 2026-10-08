import { required, schema } from "@angular/forms/signals";

export interface ISpecializationsRes {
  status: boolean;
  result: Result[];
  message: string;
}

export interface Result {
  specializationId: string;
  name: string;
  description: string;
  doctors: Doctor[];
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
  specialization: Specialization;
}

export interface Specialization {
  specializationId: string;
  name: string;
  description: string;
  doctors: any[];
}

export interface ISpecializationsReq {
  specializationId: string;
  name: string;
  description: string;
}

export const initSpecialization: ISpecializationsReq = {
  specializationId: "",
  name: "",
  description: ""
};

export const specializationSchema = schema<ISpecializationsReq>((root)=>{
  required(root.name, {message:"Name is required"}),
  required(root.description,{message:"Description is required"})
})
