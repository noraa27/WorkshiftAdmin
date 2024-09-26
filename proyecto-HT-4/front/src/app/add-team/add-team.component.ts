import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { MatPaginator } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { TeamsService } from '../services/team.service';
import { UsersService } from '../services/users.service';

@Component({
  selector: 'app-add-team',
  standalone: true,
  imports: [HttpClientModule, CommonModule, MaterialModule, RouterModule, RouterLink, RouterOutlet, MatPaginator],
  templateUrl: './add-team.component.html',
  styleUrl: './add-team.component.css',
  providers: [TeamsService, UsersService]
})
export class AddTeamComponent implements OnInit{
  angForm : FormGroup;
  selectedUser: any;
  possible_members: any;

  constructor(
    private fb: FormBuilder,
    private route: Router,
    private teamService:  TeamsService,
    private userService: UsersService,
    private httpClient: HttpClient,
    private toastr: ToastrService
  ){
    this.angForm = this.fb.group({
      name: ['', Validators.required],
      selectedUser: ''
    })
  }

  postdata(){
   // if(this.angForm.valid){
      console.log(this.selectedUser);
      this.teamService.addTeam(this.angForm.value.name, this.selectedUser).
        subscribe( res => {
          this.toastr.success('Equipo añadido correctamente')
          this.route.navigate(['list-teams']);
      })
   // }
   // else{
   //   this.toastr.warning('Introducir datos')
   // }
  }

  ngOnInit(): void {
    this.loadData();
  };

  loadData(){
    this.userService.listUsers().subscribe((data) => {
      this.possible_members = data;
    })
  }

}
