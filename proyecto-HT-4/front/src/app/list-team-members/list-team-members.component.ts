import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AsyncSubject, BehaviorSubject, Observable, Subject } from 'rxjs';
import { TeamsService } from '../services/team.service';
import { ActivatedRoute, Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { MatCardModule } from '@angular/material/card';  // Importar MatCardModule
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatSelectChange } from '@angular/material/select'; // Importa MatSelectChange
import { MatPaginator } from '@angular/material/paginator';
import { User } from '../models/user';
import { MatTableDataSource } from '@angular/material/table';
import {} from '@angular/common/http'; // Importa HttpClientModule
import { HttpClientModule } from '@angular/common/http';


@Component({
  selector: 'app-list-team-members',
  standalone: true,
  imports: [MaterialModule, CommonModule, MatDatepickerModule, MatFormFieldModule, MatSelectModule, MatInputModule,  RouterModule, RouterLink, RouterOutlet, MatPaginator, HttpClientModule],
  templateUrl: './list-team-members.component.html',
  styleUrl: './list-team-members.component.css',
   providers: [provideNativeDateAdapter(), TeamsService]
})
export class ListTeamMembersComponent implements OnInit{

  displayedColumns: string[] = ['name', 'lastName', 'add_wks', 'add_wks_period']; // Define las columnas que se mostrarán en la tabla

  users: any;
  id: any;
  teamName: any;
  subscription: any;
  dataSource = new MatTableDataSource<User>();

   constructor(
        private route: Router,
        private teamService:  TeamsService,
        private activateRoute: ActivatedRoute
   ){
        this.subscription = this.activateRoute.paramMap
            .subscribe(params => {
              this.id = params.get('id');
            })
   }


   async ngOnInit(): Promise<void>{
       await this.loadTeam();
       await this.loadMembers();
   }


  async loadTeam(){
      let teamData = await this.teamService.getTeamById(this.id).toPromise();
      this.teamName = teamData.name;
  }

   async loadMembers(){
     this.teamService.getMembers(this.id).subscribe((data: any) => {
           this.users = new MatTableDataSource<User>(data);
     });
   }

 // Custom filter predicate to filter across all columns
   applyFilter(event: Event) {
     const filterValue = (event.target as HTMLInputElement).value;
     // this.users.filter = filterValue.trim().toLowerCase();
     this.users.filterPredicate = (data: any, filter: string) => {
       const values = Object.values(data).map(value => value.toString().toLowerCase());
       return values.some(value => value.includes(filter));
     };
     this.users.filter = filterValue;
   }

}
