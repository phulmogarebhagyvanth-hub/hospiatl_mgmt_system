import { Component } from '@angular/core';
import { AdminuthService } from '../adminuth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-adlogin',
  templateUrl: './adlogin.component.html',
  styleUrl: './adlogin.component.css'
})
export class AdloginComponent {

 username:string=''
 password:string=''
 inValidlogin=false;
  adminAuthService: any;

 constructor (private adloginServive:AdminuthService,private router:Router){}
 
 checkLogin(){

    if(this.adminAuthService.authenticate(this.username,this.password)){

       this.router.navigate(['admin'])
       this.inValidlogin=false;

    }
    else{

      this.inValidlogin=true;
      alert("Wrong Credentuials");
      this.router.navigate(['home'])
    }
 }
}
