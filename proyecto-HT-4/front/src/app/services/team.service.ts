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

  public addTeam(name: any, manager: any){
    return this.httpClient.post<any>(this.baseUrl+"new", {name, manager}).pipe(map((Team:any) => {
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

  getMembers(teamId: any){
    return this.httpClient.get(this.baseUrl+teamId+'/members')
  }

  getTeamById(id: number){
    return this.httpClient.get<Team>(this.baseUrl+id);
  }

  getPossibleMembers(id: number){
    return this.httpClient.get(this.baseUrl+id+'/members_not_inserted')
  }

  updateTeam(teamID: any, name: any, managerID: any){
    console.log("new name: " + name + " managerID: " + managerID)
    return this.httpClient.put<Team>(this.baseUrl+teamID+'/update', {name, managerID});
  }

  addMember(teamID: number, userID: number){
      return this.httpClient.post<Team>(this.baseUrl+'insert_user', {teamID, userID});
  }
/*
  addMember(teamID: number, userID: number){
    const url = this.baseUrl+teamID+'/insert_member/'+userID
    return this.httpClient.post(url,{});
  }
*/

  deleteMember(teamID: number, userID: number){
    const url = this.baseUrl+teamID+'/delete_member/'+userID
    console.log(url)
    return this.httpClient.post(url,{});
  }


}

//   AÑADIR:
// Listar usuarios de un team
// Añadir usuario a un team
// Eliminar usuario de un team
// Mover usuario de un team a otro

