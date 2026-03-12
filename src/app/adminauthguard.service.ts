import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, Router, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AdminauthguardService implements CanActivate{
  isUserLoggedIn: any;

  constructor(private adminAuthSevice:AdminauthguardService,private router:Router) { }

  canActivate() {
    
    if(this.adminAuthSevice.isUserLoggedIn()){

      return true;
    }
    else{
       this.router.navigate(['adlogin'])
        return false;
      }
  }
}
