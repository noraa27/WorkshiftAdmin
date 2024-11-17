import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Team } from '../models/team';
import { TeamsService } from '../services/team.service';
import { UsersService } from '../services/users.service';
import { HttpClientModule } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material.module';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-list-members',
  standalone: true,
  imports: [HttpClientModule, CommonModule, MaterialModule, RouterModule, RouterLink, RouterOutlet, MatPaginator],
  providers: [TeamsService, UsersService],
  templateUrl: './list-members.component.html',
  styleUrl: './list-members.component.css'
})
export class ListMembersComponent implements OnInit{

  id: any;
  team: any;
  teamName: any;
  members: any;
  users: any;
  possible_members: any;
  subscription: any;
  selectedUser: any;
  selectedManager: any;
  displayedColumns: string[] = ['name', 'last_name', 'action'];
  @ViewChild(MatPaginator) paginator: MatPaginator;
  editForm: FormGroup;
  teamNameNew: any;


  constructor(
    private teamService: TeamsService,
    private route: Router,
    private toastr: ToastrService,
    private activateRoute: ActivatedRoute,
    //private fb: FormBuilder,
    private usersService: UsersService
  ){

    this.subscription = this.activateRoute.paramMap
    .subscribe(params => {
      this.id = params.get('id');
    })
  /*
console.log(this.teamName)
    this.editForm = this.fb.group({
          id: [''],
          name: [this.teamName, Validators.required],
          managerId: ['', Validators.required] // Añade managerId al formulario
        });
      */
  }

  async ngOnInit(): Promise<void>  {
    await this.loadData();
     // Initialize form after data is fetched

   // console.log("name " + this.teamName);
  }

  async loadData(){

    /*
    // Convert the observable to a promise and await it
      const membersData = await this.teamService.getMembers(this.id).toPromise();
      this.members = membersData;

      const teamData = await this.teamService.getTeamById(this.id).toPromise();
      this.team = teamData;
      this.teamName = teamData.name;
      console.log("nombre dentro " + this.teamName); // This should correctly log the team name

      const possibleMembersData = await this.teamService.getPossibleMembers(this.id).toPromise();
      this.possible_members = possibleMembersData;

      const usersData = await this.teamService.getMembers(this.id).toPromise();
      this.users = usersData;
*/

    this.teamService.getMembers(this.id).subscribe((data) => {
      this.members = data;
    })

   const teamData = await this.teamService.getTeamById(this.id).toPromise();
     this.team = teamData;
     this.teamName = teamData.name;
     //console.log("nombre dentro " + this.teamName); // Correctly logs the team name
    /*  this.editForm = this.fb.group({
         id: [this.team.id],
         name: [this.teamName, Validators.required],
         managerId: ['', Validators.required], // Add managerId to the form
      });
*/
    this.teamService.getPossibleMembers(this.id).subscribe((data) => {
      this.possible_members = data;
    })

   this.teamService.getMembers(this.id).subscribe((data) => {
        this.users = data;
      })
  }

  addMember(teamID: number, userID: number){
    console.log(userID)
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
    );
  }

  deleteMember(teamID: number, userID: number){
    this.teamService.deleteMember(teamID, userID).subscribe(
      response => {
        setTimeout(() => {
          this.loadData()
          this.toastr.success('Miembro eliminado')
        },1000)
      },
      (error) => {
        console.error('Error adding member:', error);
      }
    );;
  }

  editData(){
    const updatedTeamName = this.teamNameNew?.trim() ? this.teamNameNew : this.teamName;

    console.log("new name2 ", updatedTeamName);
    //if(this.editForm.valid){
    /*
      const teamData = {
              ...this.editForm.value // Incluye todos los datos del formulario
            };
*/
      //console.log(this.editForm.value.managerID);
      //console.log(teamData);

      this.teamService.updateTeam(this.team.id, updatedTeamName, this.selectedManager)
      .subscribe(
        res => { setTimeout(() => {
          this.team = res;
          this.toastr.success('Actualizado correctamente');
        },1000),
         this.route.navigate(['/list-teams'])
        },
        (error) => {
          console.error('Error changing team name:', error);
        }
      );
   // }
  //  else{
  //    this.toastr.warning('Introducir datos');
  //  }
  }

  // Custom filter predicate to filter across all columns
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;

    // this.teams.filter = filterValue.trim().toLowerCase();
    this.members.filterPredicate = (data: Team, filter: string) => {
      const values = Object.values(data).map(value => value.toString().toLowerCase());
      return values.some(value => value.includes(filter));
    };
    this.members.filter = filterValue;
  }

}
