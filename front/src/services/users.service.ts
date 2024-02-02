import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  // canActivate(arg0: any, arg1: any): boolean | import("@angular/router").UrlTree | import("rxjs").Observable<boolean | import("@angular/router").UrlTree> | Promise<boolean | import("@angular/router").UrlTree> {
  //   throw new Error("Method not implemented.");
  // }

  baseUrl:string = "http://localhost:5000/api/user/"
  canActivate: any;

  constructor(private httpClient: HttpClient) { }

  public addUser(name: any, lastName: any, username: any, mail: any ,password: any, dni: any, dateOfBirth: any, phone: any){
    return this.httpClient.post<any>(this.baseUrl+"new", { name, lastName, username, mail, password, dni, dateOfBirth, phone }).pipe(map((User:any) => {
        return User;
    }));
  }

  public listUsers(){
    return this.httpClient.get<User[]>(this.baseUrl+'all-activated');
  }

  deleteUser(userId: any)
  {
    return this.httpClient.delete(this.baseUrl+userId+'/remove');    
  }


  getUserbyId(id: number){
    return this.httpClient.get<User>(this.baseUrl+id);
  }

  updateUser(userID: any, name: any, lastName: any, username: any, mail: any, password: any, dni: any, dateOfBirth: any, phone: any){
    console.log("USERID", userID)
    if(userID){
    return this.httpClient.put<User>(this.baseUrl+userID+'/update', { name, lastName, username,  mail, password, dni, dateOfBirth, phone });
    }
    else{
      return null
    }
  }

  // Returns true if the user is logged in
  isLogged(){
    return sessionStorage.getItem('username') != null;
  } 

}
 