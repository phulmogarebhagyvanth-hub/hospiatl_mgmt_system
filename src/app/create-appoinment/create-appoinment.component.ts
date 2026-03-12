import { Component } from '@angular/core';
import { Appointment } from '../appointment';
import { AppointmentService } from '../appointment.service';
import { Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-create-appoinment',
  templateUrl: './create-appoinment.component.html',
  styleUrl: './create-appoinment.component.css'
})
export class CreateAppoinmentComponent {

   
   appointMnets:Appointment[]=[]

   appointmentForm!:FormGroup;

   constructor(private appointmentService :AppointmentService,private router:Router,
    private fb:FormBuilder ,
    private toster: ToastrService
   ){
 this.appointmentForm=this.fb.group({
    name:[''],
    age:[''],
    symptoms:[''],
    number:['']

 })
   }
    
   
  

   saveAppointment(){

   this.appointmentService.createAppointment(this.appointmentForm.value).subscribe(data=>{
   this.toster.success("Appointment is sved successfully!");
    this.goToAppointment();
  })
   }
  onSubmit(){
      this.saveAppointment();
  }
  goToAppointment(){
    //this.router.navigate(['/appointmentlist'])
  }
}
