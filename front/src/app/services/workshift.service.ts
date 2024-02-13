import { Workshift } from './../models/workshift';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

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

  deleteWorkshift(workshiftId: any)
  {
    return this.httpClient.delete(this.baseUrl+workshiftId+'/remove');    
  }


  getWorkshiftById(id: number){
    return this.httpClient.get<Workshift>(this.baseUrl+id);
  }

  updateWorkshift(userID: any, name: any, startingHour: any, endingHour: any){
    return this.httpClient.put<Workshift>(this.baseUrl+userID+'/update', {name, startingHour, endingHour});
  }

}
