import { TeamsService } from './../../services/team.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Team } from '../../models/team';

@Component({
  selector: 'app-list-teams',
  standalone: true,
  imports: [HttpClientModule, CommonModule,  RouterModule, RouterLink, RouterOutlet, MatTableModule, MatPaginatorModule],
  templateUrl: './list-teams.component.html',
  styleUrl: './list-teams.component.css', 
  providers: [TeamsService]
})
export class ListTeamsComponent implements OnInit{

  teams = new MatTableDataSource<Team>();

  displayedColumns: string[] = ['name', 'members'];

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private teamService: TeamsService, private route: Router) { }

  ngOnInit(): void {    
    this.loadData();
  };
  
  loadData(){
    this.teamService.listTeams().subscribe((data) => {
      this.teams = new MatTableDataSource<Team>(data);
      this.teams.paginator = this.paginator;
      console.log(data)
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
