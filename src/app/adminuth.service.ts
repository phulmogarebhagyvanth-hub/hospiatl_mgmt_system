import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminuthService {

  constructor() { }

  autenticate(username:string,password:string){

       if(username=='andhaka'&&password=='andhaka0018'){

        sessionStorage.setItem('username',username);
         return true

       }
       else{
       return false
       }
  }

   isUserLoggedIn(){

    console.log("user login ho gaye hai")
    let user= sessionStorage.getItem('username2');

    return !(user==null)
   }

   logout(){

      console.log("logout user")
      sessionStorage.removeItem('username2');
   }
}
