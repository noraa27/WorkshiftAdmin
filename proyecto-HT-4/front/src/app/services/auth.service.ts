import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  user$: any;

  baseUrl:string = "http://localhost:5000/api/user"

  /**
   * Url to redirect after login
   */
  redirectUrl?: string | null;


  constructor(private httpClient: HttpClient) { }

  // Returns true if the user is logged in
  isLoggedIn(){
    let isLoggedIn = false;
    if (sessionStorage.getItem('username')){
      isLoggedIn = true;
    }
    return this.isLoggedIn;
  }

  getUserByUsername(username: any): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    const body = {
      username: username
    };
    return this.httpClient.post<User>(this.baseUrl, body, { headers: headers });
  }


}
