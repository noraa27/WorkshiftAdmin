import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  baseUrl:string = "http://localhost:5000/api/user/"

  constructor(private httpClient: HttpClient) { }

  public addUser(name: any, lastName: any, dni: any, dateOfBirth: any, mail: any, phone: any){
    return this.httpClient.post<any>(this.baseUrl+"new", {name,lastName,dni,dateOfBirth,mail,phone}).pipe(map((User:any) => {
        return User;
    }));
  }

  public listUsers(){
    return this.httpClient.get<User[]>(this.baseUrl+'all');
  }

  deleteUser(userId: any)
  {
    return this.httpClient.delete(this.baseUrl+userId+'/remove');    
  }


  getUserbyId(id: number){
    return this.httpClient.get<User>(this.baseUrl+id);
  }

  updateUser(userID: any, name: any, lastName: any, dni: any, dateOfBirth: any, mail: any, phone: any){
    return this.httpClient.put<User>(this.baseUrl+userID+'/update', {name, lastName, dni, dateOfBirth, mail, phone});
  }

}
