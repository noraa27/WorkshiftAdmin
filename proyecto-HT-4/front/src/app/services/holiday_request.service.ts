import { HolidayRequest } from './../models/holiday_request';
import { HttpClient, HttpHeaders, HttpClientModule, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class HolidayRequestService {

  baseUrl:string = "http://localhost:5000/api/holiday_request"

    constructor(private httpClient: HttpClient) { }

    addHolidayRequest(username: any, start_date: any, end_date: any){
         return this.httpClient.post<any>(this.baseUrl+"/new", { username, start_date, end_date } ).pipe(map((HolidayRequest:any) => {
            return HolidayRequest;
        }));
    }

    listHolidayRequestByStatus(status: any){
      const params = new HttpParams().set('status', status.toString());
       return this.httpClient.get<HolidayRequest[]>(this.baseUrl+'/all-by-status', { params });
    }

    listHolidayRequestByStatusAndUser(status: any, user: any): Observable<any>{
          const params = new HttpParams().set('status', status.toString())
                                         .set('username', sessionStorage.getItem('username')!);
           return this.httpClient.get<HolidayRequest[]>(this.baseUrl+'/all-by-status-and-username', { params });
    }

   listHolidayRequestByUser(user: any){
            const params = new HttpParams().set('username', sessionStorage.getItem('username')!);
             return this.httpClient.get<HolidayRequest[]>(this.baseUrl+'/all-holidays-by-username', { params });
      }

     acceptHolidayRequest(id: any): Observable<any>{
       return this.httpClient.post<any>(this.baseUrl + "/accept", {id}).pipe(map((HolidayRequest:any) => {
                                                                                    return HolidayRequest;
                                                                                }));
     }

     rejectHolidayRequest(id:any): Observable<any>{
       return this.httpClient.post<any>(this.baseUrl + "/reject", {id});
     }

}
