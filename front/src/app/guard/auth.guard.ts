// import { Injectable } from '@angular/core';
// import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
// import { Observable } from 'rxjs';
// import { UsersService } from '../../services/users.service';
// import { ToastrService } from 'ngx-toastr';

import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from "@angular/router";
import { UsersService } from "../../services/users.service";
import { inject } from "@angular/core";
import { User } from "../../models/user";

// @Injectable({
//   providedIn: 'root',
// })

// export class authGuard implements CanActivate{
//    constructor(private service: UsersService, private router: Router, private toastr: ToastrService){}

//    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree{
    
//     if(this.service.isLogged()){
//       return true;
//     }
//     else{
//       this.router.navigate(['login'])
//       return false;
//     }
//    }
   
// }



export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot) => {
    return inject(UsersService).canActivate(inject(User), route.params['id']);
};
