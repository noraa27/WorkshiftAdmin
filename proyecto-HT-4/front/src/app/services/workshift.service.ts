import { Workshift } from './../models/workshift';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WorkshiftService {

  baseUrl:string = "http://localhost:5000/api/workshift/"

  constructor(private httpClient: HttpClient) { }

  public addWorkshift(name: any, startingHour: any, endingHour: any){
    return this.httpClient.post<any>(this.baseUrl+"new", {name,startingHour,endingHour}).pipe(map((Workshift:any) => {
        return Workshift;
    }));
  }

  public listWorkshifts(){
    return this.httpClient.get<Workshift[]>(this.baseUrl+'all');
  }

  public listWorkshiftsByUserId(userId: any){
     return this.httpClient.get<any[]>(this.baseUrl+'user/'+userId +'/all');
   }

  deleteWorkshiftById(workshiftId: any)
  {
    return this.httpClient.delete(this.baseUrl+workshiftId+'remove');
  }


  getWorkshift(id: number){
    return this.httpClient.get<Workshift>(this.baseUrl+id);
  }

  async getPromiseWorkshiftById(id: number): Promise<any> {
     const workshift = await this.httpClient.get<any>(this.baseUrl + id).toPromise();
     return workshift;
   }

  updateWorkshift(userID: any, name: any, startingHour: any, endingHour: any){
    return this.httpClient.put<Workshift>(this.baseUrl+userID+'update', {name, startingHour, endingHour});
  }

  addWorkshiftToUser(wksID: any, userID: any, date: any){
    return this.httpClient.post<any>(this.baseUrl+'add_wks_to_user', { wksID, userID, date });
  }

  addWorkshiftToUserForPeriod(wksID: any, userID: any, start_date: any, end_date: any){
    return this.httpClient.post<any>(this.baseUrl+'add_wks_to_user_on_period', { wksID, userID, start_date, end_date });
  }

   deleteWorkshiftToUser(wksID: any, userID: any, date: any): Observable<any> {
      const body = {
        wksID: wksID,
        userID: userID,
        date: date
      };

      // Make the DELETE request and pass the data as the body of the request
      return this.httpClient.delete<any>(this.baseUrl+ "delete_wks_to_user", { body });
    }

}
