import { TeamsService } from './../../services/team.service';
import { Component, OnInit } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-teams',
  standalone: true,
  imports: [HttpClientModule, CommonModule,  RouterModule, RouterLink, RouterOutlet],
  templateUrl: './list-teams.component.html',
  styleUrl: './list-teams.component.css', 
  providers: [TeamsService]
})
export class ListTeamsComponent implements OnInit{

  teams: any;

  constructor(private teamService: TeamsService, private route: Router) { }

  ngOnInit(): void {
    this.teamService.listTeams()
    .subscribe((data: any) => {
       this.teams = data
       console.log(this.teams)
    });
  }

  deleteTeam(teamId: any)
  {
    this.teamService.deleteTeam(teamId)
    .subscribe(data => {
        setTimeout(() => {
          this.teamService.listTeams()
          .subscribe((data:any) => {
            this.teams = data;
          });
        },6000);
    });
  }

  addTeam(): void{
    this.route.navigate(['add-team']);
  }

}
