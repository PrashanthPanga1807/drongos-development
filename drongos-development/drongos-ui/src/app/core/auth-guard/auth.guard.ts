// import { CanActivateFn } from '@angular/router';
// export const authGuard: CanActivateFn = (route, state) => {
//   return true;
// };

import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, RouterStateSnapshot } from "@angular/router";
import { AuthService } from "../auth-service/auth.service";


@Injectable({
  providedIn: 'root'
})
export class authGuard  implements  CanActivate{
  
   constructor(private authService:AuthService){}
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if(this.authService.IsAuthenticated())
    {
      return true;
    }
    else{
      return false;
    }
  }
  }