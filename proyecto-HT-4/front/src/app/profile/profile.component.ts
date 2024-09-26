import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MaterialModule } from '../material.module';
import { UsersService } from '../services/users.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [HttpClientModule, MatCardModule, CommonModule, MaterialModule, RouterModule, RouterLink, RouterOutlet],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
  providers: [UsersService]
})
export class ProfileComponent implements OnInit{

  user: any;
  id: any;

  constructor(private UsersService: UsersService) {}

   async ngOnInit(): Promise<void> {
     await this.loadData();
     console.log("usuario " + (this.user.id));
   };

   async loadData(){
     const data = await this.UsersService.getUserByUsername( sessionStorage.getItem('username') ).toPromise();
     this.user = data;
     this.id = this.user.id;
   }

  username = sessionStorage.getItem('username')
  name = sessionStorage.getItem('name')
  lastName = sessionStorage.getItem('lastName')
  mail = sessionStorage.getItem('mail')
  dni = sessionStorage.getItem('dni')
  dateOfBirth = sessionStorage.getItem('dateOfBirth')
  phone = sessionStorage.getItem('phone')

}

