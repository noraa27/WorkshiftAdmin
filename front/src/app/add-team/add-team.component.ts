import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { TeamsService } from '../../services/team.service';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';


@Component({
  selector: 'app-add-team',
  standalone: true,
  imports: [MaterialModule, HttpClientModule],
  templateUrl: './add-team.component.html',
  styleUrl: './add-team.component.css',
  providers: [TeamsService]
})
export class AddTeamComponent{
  angForm : FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: Router,
    private teamService:  TeamsService,
    private httpClient: HttpClient,
    private toastr: ToastrService
  ){
    this.angForm = this.fb.group({
      id: [],
      name: ['', Validators.required]
    })
  }

  postdata(form:any){
    if(this.angForm.valid){
      this.teamService.addTeam(this.angForm.value.name).
        subscribe( res => {
          this.toastr.success('Equipo añadido correctamente')
          this.route.navigate(['list-teams']);
      })
    }
    else{
      this.toastr.warning('Introducir datos')
    }    
  }

}
