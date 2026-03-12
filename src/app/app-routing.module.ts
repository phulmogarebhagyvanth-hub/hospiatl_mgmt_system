import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdmindashComponent } from './admindash/admindash.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { CreateAppoinmentComponent } from './create-appoinment/create-appoinment.component';
import { HomeComponent } from './home/home.component';
import { DocdashComponent } from './docdash/docdash.component';
import { CreatePatientComponent } from './create-patient/create-patient.component';
import { MedicinelistComponent } from './medicinelist/medicinelist.component';
import { CreateMedicineComponent } from './create-medicine/create-medicine.component';
import { UpdatePatientComponent } from './update-patient/update-patient.component';
import { ViewPatientComponent } from './view-patient/view-patient.component';
import { DocloginComponent } from './doclogin/doclogin.component';
import { AdminauthguardService } from './adminauthguard.service';

const routes: Routes = [

  {
    path: 'admin',
    component: AdmindashComponent,
    canActivate: [AdminauthguardService]
  },

  {
    path: 'appointmenlist',
    component: AppointmentComponent
  },

  {
    path: 'create-appointment',
    component: CreateAppoinmentComponent
  },

  {
    path: 'home',
    component: HomeComponent
  },

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: 'docdash',
    component: DocdashComponent
  },

  {
    path: 'createpatient',
    component: CreatePatientComponent
  },

  {
    path: 'view-medicine',
    component: MedicinelistComponent
  },

  {
    path: 'create-medicine',
    component: CreateMedicineComponent
  },

  {
    path: 'update-patient/:id',
    component: UpdatePatientComponent
  },

  {
    path: 'view-patient/:id',
    component: ViewPatientComponent
  },

  {
    path: 'doclogin',
    component: DocloginComponent
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }