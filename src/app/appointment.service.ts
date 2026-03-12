import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Appointment } from './appointment';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService 
{

  constructor(private httpClient:HttpClient) { }

   private baseUrl="http://localhost:8090/api/v2"

   getAllAppointmets():Observable<Appointment[]>{

     return this.httpClient.get<Appointment[]>(`${this.baseUrl}/appointments`);

   }

   createAppointment(appoinment:Appointment):Observable<Appointment>{

     return this.httpClient.post<Appointment>(`${this.baseUrl}/appointments`,appoinment);
   }

  deleteAppointment(id:number):Observable<any>{

    return this.httpClient.delete(`${this.baseUrl}/appointments/${id}`)

  }
}
    
