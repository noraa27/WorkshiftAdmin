import { Holiday } from './../models/holiday';
import { HttpClient, HttpHeaders, HttpClientModule } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class HolidaysService {

  baseUrl:string = "http://localhost:5000/api/holiday"

  constructor(private httpClient: HttpClient) { }
/*
  public addUser(name: any, lastName: any, username: any, mail: any ,password: any, dni: any, dateOfBirth: any, phone: any){
    return this.httpClient.post<any>(this.baseUrl+"/new", { name, lastName, username, mail, password, dni, dateOfBirth, phone }).pipe(map((User:any) => {
        return User;
    }));
  }
*/

  public listHolidays(){
    return this.httpClient.get<Holiday[]>(this.baseUrl+'/all');
  }

  public getHolidaybyUserId(userId: any){
    return this.httpClient.get<Holiday[]>(this.baseUrl+'/user/'+userId+'/all');
  }

  async getPromiseHolidaybyId(userId: any): Promise<any>{
    const holiday = await this.httpClient.get<any>(this.baseUrl +'/'+ userId).toPromise();
    return holiday;
  }

  public deleteHolidayById(holidayId: any): Observable<any>{
    return this.httpClient.delete(this.baseUrl+"/"+holidayId+'/remove');
  }
/*
  deleteUser(userId: any)
  {
    return this.httpClient.delete(this.baseUrl+"/"+userId+'/remove');
  }


  getUserbyId(id: number){
    return this.httpClient.get<User>(this.baseUrl+"/"+id);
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

  updateUser(userID: any, name: any, lastName: any, username: any, mail: any, password: any, dni: any, dateOfBirth: any, phone: any){
    return this.httpClient.put<User>(this.baseUrl+"/"+userID+'/update', {name, lastName, username, mail, password, dni, dateOfBirth, phone});
  }


  checkIfUsernameAvailable(username: any): Observable<any>{
    return this.httpClient.post<any>(this.baseUrl+"/"+'username_availability',{username})
  }

  checkIfDNIAvailable(dni: any){
    return this.httpClient.post<any>(this.baseUrl+"/"+'dni_availability',{dni})
  }
*/
}

// Export the factory function
// export function UsersServiceFactory(http: HttpClient, ht: HttpClientModule) {
//   return new UsersService(http, ht);
// }
