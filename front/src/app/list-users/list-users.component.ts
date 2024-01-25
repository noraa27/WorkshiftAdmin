import { Component, OnInit } from '@angular/core';
import {CommonModule} from '@angular/common';
import { first } from 'rxjs';
import { UsersService } from '../../services/users.service';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-list-users',
  standalone: true,
  imports: [HttpClientModule, CommonModule,  RouterModule, RouterLink, RouterOutlet],
  templateUrl: './list-users.component.html',
  template: '<td>EDIT <button (click)="deleteUser(user.id)">Delete</button></td>',
  styleUrl: './list-users.component.css',
  providers: [UsersService]
})
export class ListUsersComponent implements OnInit{

  users: any;

  constructor(private UsersService: UsersService, private route: Router) { }

  ngOnInit(): void {
    
    this.UsersService.listUsers()
    .subscribe((data: any) => {
       this.users = data
       console.log(data)
    });
  }
  
  deleteUser(userId: any)
  {
    this.UsersService.deleteUser(userId)
    .subscribe(data => {
        setTimeout(() => {
          this.UsersService.listUsers()
          .subscribe((data:any) => {
            this.users = data;
          });
        },6000);
    });
  }

  addUser(): void{
    this.route.navigate(['add-user']);
  }

}


