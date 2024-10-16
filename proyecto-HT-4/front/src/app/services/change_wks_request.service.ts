import { ChangeWKSRequest } from './../models/change_wks';
import { HttpClient, HttpHeaders, HttpClientModule, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject, map } from 'rxjs';


@Injectable({
  providedIn: 'root'
})

export class ChangeWKSRequestService {
    baseUrl:string = "http://localhost:5000/api/change_wks_request"

    constructor(private httpClient: HttpClient) { }

    addChangeWKSRequest(username: any, date: any, wks_old: any, wks_new: any){
         return this.httpClient.post<any>(this.baseUrl+"/new", { username, date, wks_old, wks_new }).pipe(map((ChangeWKSRequest:any) => {
            return ChangeWKSRequest;
        }));
    }

    listChangeWKSRequestByStatus(status: any){
      const params = new HttpParams().set('status', status.toString());
       return this.httpClient.get<ChangeWKSRequest[]>(this.baseUrl+'/all-by-status', { params });
    }

    listChangeWKSRequestByStatusAndUser(status: any, user: any): Observable<any>{
          const params = new HttpParams().set('status', status.toString())
                                         .set('username', sessionStorage.getItem('username')!);
           return this.httpClient.get<ChangeWKSRequest[]>(this.baseUrl+'/all-by-status-and-username', { params });
    }

    listChangeWKSRequestByUser(user: any){
              const params = new HttpParams().set('username', sessionStorage.getItem('username')!);
               return this.httpClient.get<ChangeWKSRequest[]>(this.baseUrl+'/all-by-username', { params });
    }

    acceptChangeWKSRequest(id: any): Observable<any>{
      return this.httpClient.post<any>(this.baseUrl + "/accept", {id}).pipe(map((ChangeWKSRequest:any) => {
                                                                                   return ChangeWKSRequest;
                                                                               }));
    }

   rejectChangeWKSRequest(id:any): Observable<any>{
     return this.httpClient.post<any>(this.baseUrl + "/reject", {id});
   }

}
