import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Team } from '../models/team';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TeamsService {

  baseUrl:string = "http://localhost:5000/api/team/"

  constructor(private httpClient: HttpClient) { }

  public addTeam(name: any){
    return this.httpClient.post<any>(this.baseUrl+"new", {name}).pipe(map((Team:any) => {
        return Team;
    }));
  }

  public listTeams(){
    return this.httpClient.get<Team[]>(this.baseUrl+'all');
  }

  deleteTeam(teamId: any)
  {
    return this.httpClient.delete(this.baseUrl+teamId+'/remove');    
  }


  getTeamById(id: number){
    return this.httpClient.get<Team>(this.baseUrl+id);
  }

  updateTeam(teamID: any, name: any){
    return this.httpClient.put<Team>(this.baseUrl+teamID+'/update', {name});
  }

  addMember(teamID: number, userID: number){
    console.log("Hola desde add member")
    const url = this.baseUrl+teamID+'/insert_member/'+userID;
    console.log(url)
    return this.httpClient.post(url,{});
    // return this.httpClient.request(this.baseUrl+teamID+'/insert_member/'+userID, {});
  }


  }

//   AÑADIR: 
// Listar usuarios de un team
// Añadir usuario a un team
// Eliminar usuario de un team
// Mover usuario de un team a otro

