import { ToastrService } from 'ngx-toastr';
import { Component, OnInit, ViewChild } from '@angular/core';
import {} from '@angular/common/http';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Team } from '../models/team';
import { MaterialModule } from '../material.module';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { UsersService } from '../services/users.service';
import { TeamsService } from '../services/team.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-list-teams',
  standalone: true,
  imports: [ CommonModule, MaterialModule, RouterModule, RouterLink, RouterOutlet, HttpClientModule],
  templateUrl: './list-teams.component.html',
  styleUrl: './list-teams.component.css',
  providers: [TeamsService, UsersService]
})
export class ListTeamsComponent implements OnInit{

  teams = new MatTableDataSource<Team>();

  users: any;

  possibleMembers: any;

  selectedUser: number;

  managerID: any;

  manager: any;

  displayedColumns: string[] = ['name', 'members', 'manager', 'add_wks', 'add_wks_auto','members_action', 'delete'];

  isManager: Boolean = false;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private teamService: TeamsService, private userService: UsersService, private route: Router, private toastr: ToastrService) { }

  async ngOnInit(): Promise<void> {
    this.loadData();
    await this.checkIfManager();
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
            this.toastr.success('Equipo borrado correctamente')
          });
        },1000);
    });
  }

  getPossibleMembers(id: number){
    this.teamService.getPossibleMembers(id).subscribe((data) => {
      this.possibleMembers = data;
    })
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
    this.teamService.addMember(teamID, userID).subscribe(
      response => {
        setTimeout(() => {
          this.loadData()
          this.toastr.success('Miembro añadido')
        },1000)
      },
      (error) => {
        this.toastr.error('Ha habido un problema insertando un nuevo usuario al equipo')
        console.error('Error adding member:', error);
      }
    );;
  }

  async checkIfManager() {
        try {
            const data = await this.userService.checkIfManager(sessionStorage['username']).toPromise();
            this.isManager = data.is_manager;
        } catch (error) {
            console.error("Error checking if manager:", error);
        }
    }

}
