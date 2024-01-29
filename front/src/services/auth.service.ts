import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  baseUrl:string = "http://localhost:5000/api/user"

  

  constructor(private httpClient: HttpClient) { }

  getUserByUsername(username: string): Observable<any> {
    const url = `${this.baseUrl}`;
    const body = { 'name': username }
    return this.httpClient.post(url, body);
  }

  getUserbyId(id: number){
    return this.httpClient.get<User>(this.baseUrl+id);
  }

  updateUser(userID: any, name: any, lastName: any, dni: any, dateOfBirth: any, mail: any, phone: any){
    return this.httpClient.put<User>(this.baseUrl+userID+'/update', {name, lastName, dni, dateOfBirth, mail, phone});
  }

}
