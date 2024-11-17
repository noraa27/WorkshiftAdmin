import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule, RouterLink, RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { TeamsService } from '../services/team.service';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { Team } from '../models/team';


@Component({
  selector: 'app-edit-team',
  standalone: true,
  imports: [MaterialModule, HttpClientModule, RouterModule, CommonModule, RouterLink, RouterOutlet, MatSelectModule],
  templateUrl: './edit-team.component.html',
  styleUrl: './edit-team.component.css',
  providers: [TeamsService]
})
export class EditTeamComponent implements OnInit{

  editForm : FormGroup;
  crd: any;
  error: any;
  subscription: any;
  team: any;
  id: any;
  success: any;
  selectedUser: number;
  members: any;

  constructor(
    private fb: FormBuilder,
    private route: Router,
    private teamService:  TeamsService,
    private activateRoute: ActivatedRoute,
    private toastr: ToastrService
  ){

    this.editForm = this.fb.group({

      id: [''],
      name: ['', Validators.required],
      members:['']
    })

    this.subscription = this.activateRoute.paramMap
    .subscribe(params => {
      this.id = params.get('id');
    })
  }

  ngOnInit(): void {
    this.getTeam(this.id)
  }

  getTeam(id: number): void{
    this.teamService.getTeamById(id).subscribe(
     (res:any) => {
      this.team = res.name;
      this.members = res.members.members
     },
     (err) => {
        this.error = err;
     }
    );
  }

  getMembers(teamID: number): void{
    this.teamService.getMembers(teamID).subscribe(
      (res:any) =>{
        this.members = res;
      }
    )
  }

  editData(){
      console.log("new name ", this.editForm.value.name);
    if(this.editForm.valid){
      this.teamService.updateTeam(this.team.id, this.editForm.value.name, 1)
      .subscribe(
        res => {
          this.team = res;
          this.toastr.success('Actualizado correctamente');
          this.route.navigate(['/list-teams'])
        }
      );
    }
    else{
      this.toastr.warning('Introducir datos');
    }
  }


}
