import { Component } from '@angular/core';
import { HeroSection } from '../../shared/components/hero-section/hero-section';
import { AppointmentForm } from '../../shared/components/appointment-form/appointment-form';
import { Features } from '../../shared/components/features/features';
import { DepartmentSection } from '../../shared/components/department-section/department-section';
import { FeaturedDoctors } from '../../shared/components/featured-doctors/featured-doctors';
import { Faq } from '../../shared/components/faq/faq';
import { Testimonials } from '../../shared/components/testimonials/testimonials';

@Component({
  imports: [HeroSection, AppointmentForm, Features, DepartmentSection, FeaturedDoctors, Faq, Testimonials],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
