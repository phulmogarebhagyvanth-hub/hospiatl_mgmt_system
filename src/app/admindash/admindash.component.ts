import { Component } from '@angular/core';
import { PatientService } from '../patient.service';
import { Patient } from '../patient';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-admindash',
  templateUrl: './admindash.component.html',
  styleUrl: './admindash.component.css'
})
export class AdmindashComponent {

  patients:Patient[]=[];
  constructor(private patientService:PatientService){}
  ngOnInit():void{
this.getPatientList();

  }
getPatientList(){

  this.patientService.getPatientList().subscribe({
      next: (data) => {
        this.patients = data;
      },
      error: (err) => {
        console.log(err);
        
      }
    });
  }

  deletePatient(id:any){
    this.patientService.deletePatient(id).subscribe(()=>{
      console.log(this.patients,id);

      this.getPatientList();
    })

    
  }
}
