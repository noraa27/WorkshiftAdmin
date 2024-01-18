import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from './user.model';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  baseUrl:string = "http://localhost:5000/api/user/"

  constructor(private httpClient: HttpClient) { }

  public addUser(name: any){
    return this.httpClient.post<any>(this.baseUrl+"new/"+name, {name}).pipe(map((User:any) => {
        return User;
    }));
  }

  public listUsers(){
    return this.httpClient.get<User[]>(this.baseUrl+'all');
  }

  deleteUser(userId: any)
  {
    // const params = new HttpParams().set('id', userId)
    // console.log('AA'+userId);
    return this.httpClient.delete(this.baseUrl+userId+'/remove');    
  }


  getUserbyId(id: number){
    return this.httpClient.get<User>(this.baseUrl+id);
  }

  updateUser(user :any){
    // console.log('AA' + user.id)
    return this.httpClient.put<User>(this.baseUrl+user.id+'/update/'+user.name, user);
  }

}
