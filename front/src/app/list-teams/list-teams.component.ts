import { ToastrService } from 'ngx-toastr';
import { UsersService } from './../../services/users.service';
import { TeamsService } from './../../services/team.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Team } from '../../models/team';
import { MaterialModule } from '../material.module';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-list-teams',
  standalone: true,
  imports: [HttpClientModule, CommonModule, MaterialModule, RouterModule, RouterLink, RouterOutlet],
  templateUrl: './list-teams.component.html',
  styleUrl: './list-teams.component.css', 
  providers: [TeamsService, UsersService]
})
export class ListTeamsComponent implements OnInit{

  teams = new MatTableDataSource<Team>();

  users: any;

  selectedUser: number;

  displayedColumns: string[] = ['name', 'members', 'add-member','action'];

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private teamService: TeamsService, private userService: UsersService, private route: Router, private toastr: ToastrService) { }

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
            this.toastr.success('Equipo borrado correctamente')
          });
        },1000);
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
    // console.log("TEAM ID ", teamID, " USER ID ", userID)
    this.teamService.addMember(teamID, userID).subscribe(
      response => {
        setTimeout(() => {
          this.loadData()
          this.toastr.success('Miembro añadido')
        },1000)
        // console.log('Add member successful:', response);
      },
      (error) => {
        console.error('Error adding member:', error);
      }
    );;
  }

}
