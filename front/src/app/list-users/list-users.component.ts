import { Component, OnInit } from '@angular/core';
import {CommonModule} from '@angular/common';
import { first } from 'rxjs';
import { UsersService } from './../users.service';
import { Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-list-users',
  standalone: true,
  imports: [HttpClientModule, CommonModule],
  templateUrl: './list-users.component.html',
  styleUrl: './list-users.component.css',
  providers: [UsersService]
})
export class ListUsersComponent implements OnInit{

  users: any;

  constructor(private UsersService: UsersService) { }

  ngOnInit(): void {
    
    this.UsersService.listUsers()
    .subscribe((data: any) => {
       this.users = data
    });
  }

}
