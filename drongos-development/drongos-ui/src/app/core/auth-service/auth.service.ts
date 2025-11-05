import { Injectable } from "@angular/core"
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot } from "@angular/router";

@Injectable({
  providedIn: 'root'
})
export class AuthService { 

loggedIn:boolean = true;
login(){
  return this.loggedIn = true;
}
logout(){
  return this.loggedIn = false;
}
IsAuthenticated(){
  return this.login();
}
}

