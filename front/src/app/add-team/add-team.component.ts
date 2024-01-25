import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { TeamsService } from '../../services/team.service';
import { first } from 'rxjs';


@Component({
  selector: 'app-add-team',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, HttpClientModule],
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
  ){
    this.angForm = this.fb.group({
      id: [],
      name: ['', Validators.required]
    })
  }

  postdata(form:any){
    this.teamService.addTeam(this.angForm.value.name).
    pipe(first())
    .subscribe( data => {
        this.route.navigate(['list-teams']);
    },
    error => {
  
    });
  }

}
