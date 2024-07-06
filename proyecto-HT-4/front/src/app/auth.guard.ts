import { inject } from "@angular/core";
import { Router } from "@angular/router";

export const AuthGuard = () => {

  const router = inject(Router);

  const username = sessionStorage.getItem('username')
  if( username ){
    return true;
  }
  else{
    router.navigate(['/login'])
    return false;
  }

} 