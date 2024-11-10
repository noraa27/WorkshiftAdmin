import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import {} from '@angular/common/http';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { User } from '../models/user';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { UsersService } from '../services/users.service';
import { WorkshiftService } from '../services/workshift.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-list-users',
  standalone: true,
  imports: [ CommonModule, MaterialModule, RouterModule, RouterLink, RouterOutlet, HttpClientModule],
  templateUrl: './list-users.component.html',
  //template: '<td>EDIT <button (click)="deleteUser(user.id)">Delete</button></td>',
  styleUrl: './list-users.component.css',
  providers: [UsersService, WorkshiftService]
})
export class ListUsersComponent implements OnInit{

  users = new MatTableDataSource<User>();

  displayedColumns: string[] = ['username', 'name', 'lastName', 'dni', 'dateOfBirth', 'mail', 'teams', 'role', 'add_wks', 'edit', 'delete'];


  @ViewChild(MatPaginator) paginator: MatPaginator;

  isManager: Boolean = false;

  constructor(private UsersService: UsersService, private route: Router, private toastr: ToastrService, private wksService: WorkshiftService) {
    this.users.filter = '';
  }

  async ngOnInit(): Promise<void> {
    this.loadData();
    await this.checkIfManager();
    console.log("Es MANAGER? " + this.isManager);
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

  async checkIfManager() {
      try {
          const data = await this.UsersService.checkIfManager(sessionStorage['username']).toPromise();
          this.isManager = data.is_manager;
      } catch (error) {
          console.error("Error checking if manager:", error);
      }
  }

  addWks(userID: any){

    this.route.navigate(['add-wks-user']);
    /*
    this.wksService.addWorkshiftToUser(userID).subscribe(
      response => {
          this.toastr.success('Turno añadido')
      },
      (error) => {
        this.toastr.error('Ha habido un problema insertando un nuevo turno')
        console.error('Error adding new workshift:', error);
      }
    );*/
  }

}
