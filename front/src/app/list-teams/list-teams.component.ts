import { UsersService } from './../../services/users.service';
import { TeamsService } from './../../services/team.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Team } from '../../models/team';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-list-teams',
  standalone: true,
  imports: [HttpClientModule, CommonModule, FormsModule, ReactiveFormsModule, RouterModule, RouterLink, RouterOutlet, MatTableModule, MatPaginatorModule, MatButtonModule, MatSelectModule],
  templateUrl: './list-teams.component.html',
  styleUrl: './list-teams.component.css', 
  providers: [TeamsService, UsersService]
})
export class ListTeamsComponent implements OnInit{

  teams = new MatTableDataSource<Team>();

  users: any;

  selectedUser: number = 0;

  displayedColumns: string[] = ['name', 'members', 'add-member','action'];

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private teamService: TeamsService, private userService: UsersService, private route: Router) { }

  ngOnInit(): void {    
    this.loadData();
  };
  
  loadData(){
    this.teamService.listTeams().subscribe((data) => {
      this.teams = new MatTableDataSource<Team>(data);
      this.teams.paginator = this.paginator;
    });
    this.userService.listUsers().subscribe((data) => {
      this.users = data;
    })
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

  // Custom filter predicate to filter across all columns
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;

    // this.teams.filter = filterValue.trim().toLowerCase();
    this.teams.filterPredicate = (data: Team, filter: string) => {
      const values = Object.values(data).map(value => value.toString().toLowerCase());
      return values.some(value => value.includes(filter));
    };
    this.teams.filter = filterValue;
  }

  addMember(teamID: number, userID: number){
    console.log("TEAM ID ", teamID, " USER ID ", userID)
    this.teamService.addMember(teamID, userID).subscribe(
      (response) => {
        console.log('Add member successful:', response);
      },
      (error) => {
        console.error('Error adding member:', error);
      }
    );;
  }

}
