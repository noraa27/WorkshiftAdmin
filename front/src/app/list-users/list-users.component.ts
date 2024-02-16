import { Component, OnInit, ViewChild } from '@angular/core';
import {CommonModule} from '@angular/common';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import {MatTableDataSource} from '@angular/material/table';
import {MatPaginator} from '@angular/material/paginator';
import { User } from '../models/user';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { UsersService } from '../services/users.service';

@Component({
  selector: 'app-list-users',
  standalone: true,
  imports: [HttpClientModule, CommonModule, MaterialModule, RouterModule, RouterLink, RouterOutlet],
  templateUrl: './list-users.component.html',
  template: '<td>EDIT <button (click)="deleteUser(user.id)">Delete</button></td>',
  styleUrl: './list-users.component.css',
  providers: [UsersService]
})
export class ListUsersComponent implements OnInit{

  users = new MatTableDataSource<User>();

  displayedColumns: string[] = ['username', 'name', 'lastName', 'dni', 'dateOfBirth', 'mail', 'teams', 'edit', 'delete'];


  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private UsersService: UsersService, private route: Router, private toastr: ToastrService) {
    this.users.filter = '';
   }

  ngOnInit(): void {    
    this.loadData();
  };
  
  loadData(){
    this.UsersService.listUsers().subscribe((data) => {
      this.users = new MatTableDataSource<User>(data);
      this.users.paginator = this.paginator;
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
            this.toastr.success('Usuario borrado correctamente')
          });
        },1000);        
    });

  }

  addUser(): void{
    this.route.navigate(['add-user']);
  }


  // Custom filter predicate to filter across all columns
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    // this.users.filter = filterValue.trim().toLowerCase();
    this.users.filterPredicate = (data: User, filter: string) => {
      const values = Object.values(data).map(value => value.toString().toLowerCase());
      return values.some(value => value.includes(filter));
    };
    this.users.filter = filterValue;
  }

}
