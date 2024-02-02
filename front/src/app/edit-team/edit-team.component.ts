import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule, RouterLink, RouterOutlet } from '@angular/router';
import { TeamsService } from '../../services/team.service';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';


@Component({
  selector: 'app-edit-team',
  standalone: true,
  imports: [MaterialModule, HttpClientModule, RouterModule, RouterLink, RouterOutlet],
  templateUrl: './edit-team.component.html',
  styleUrl: './edit-team.component.css',
  providers: [TeamsService]
})
export class EditTeamComponent implements OnInit{

  angForm : FormGroup;
  crd: any;
  error: any;
  subscription: any;
  team: any;
  id: any;
  success: any;

  constructor(
    private fb: FormBuilder,
    private route: Router,
    private teamService:  TeamsService,
    private activateRoute: ActivatedRoute,
    private toastr: ToastrService
  ){
    
    this.angForm = this.fb.group({
      
      id: [''],
      name: ['', Validators.required]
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
      this.team = res;
      this.angForm.patchValue(this.team)
     },
     (err) => {
        this.error = err;
     }
    );
  }

  editData(angForm:any){
    if(this.angForm.valid){
      this.teamService.updateTeam(this.team.id, this.angForm.value.name)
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
