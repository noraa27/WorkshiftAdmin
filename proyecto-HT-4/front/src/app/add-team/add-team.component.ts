import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms'; // Importar FormBuilder y Validators
import { HttpClient } from '@angular/common/http'; // Importar HttpClient
import { RouterModule } from '@angular/router'; // Asegurarse de que RouterModule esté importado
import { ToastrService } from 'ngx-toastr'; // Importar ToastrService
import { MaterialModule } from '../material.module'; // Asegurarse de que MaterialModule esté correctamente definido
import { MatPaginatorModule } from '@angular/material/paginator'; // Asegurarse de que MatPaginatorModule esté importado
import { CommonModule } from '@angular/common'; // Importar CommonModule
import { TeamsService } from '../services/team.service';
import { UsersService } from '../services/users.service';
import { Router } from '@angular/router'; // Asegúrate de importar Router desde @angular/router
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-add-team',
  standalone: true,
  imports: [CommonModule, MaterialModule, RouterModule, MatPaginatorModule, HttpClientModule],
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
