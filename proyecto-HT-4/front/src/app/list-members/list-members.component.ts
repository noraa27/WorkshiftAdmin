import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Team } from '../models/team';
import { TeamsService } from '../services/team.service';
import { HttpClientModule } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material.module';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-list-members',
  standalone: true,
  imports: [HttpClientModule, CommonModule, MaterialModule, RouterModule, RouterLink, RouterOutlet, MatPaginator],
  providers: [TeamsService],
  templateUrl: './list-members.component.html',
  styleUrl: './list-members.component.css'
})
export class ListMembersComponent implements OnInit{
  
  id: any;
  team: any;
  teamName: any;
  members: any;
  possible_members: any;
  subscription: any;
  selectedUser: any;
  displayedColumns: string[] = ['name', 'last_name', 'action'];
  @ViewChild(MatPaginator) paginator: MatPaginator;
  editForm: any;


  constructor(private teamService: TeamsService, private route: Router, private toastr: ToastrService, private activateRoute: ActivatedRoute, private fb: FormBuilder){

    this.subscription = this.activateRoute.paramMap
    .subscribe(params => {
      this.id = params.get('id');
    })

    this.editForm = this.fb.group({
      
      id: [''],
      name: ['', Validators.required]
    })
  } 

  ngOnInit(): void {    
    this.loadData();
  };
  
  loadData(){
    this.teamService.getMembers(this.id).subscribe((data) => {
      this.members = data;
    })
    this.teamService.getTeamById(this.id).subscribe((data)=>{
      this.team = data;
      this.teamName = data.name
    })
    this.teamService.getPossibleMembers(this.id).subscribe((data) => {
      this.possible_members = data;
    })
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
    if(this.editForm.valid){
      this.teamService.updateTeam(this.team.id, this.editForm.value.name)
      .subscribe(
        res => { setTimeout(() => {
          this.team = res;
          this.toastr.success('Actualizado correctamente');
        },1000)          
        },
        (error) => {
          console.error('Error changing team name:', error);
        }
      );
    }
    else{
      this.toastr.warning('Introducir datos');
    }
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
