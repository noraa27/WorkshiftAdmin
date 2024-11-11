import { Workshift } from '../models/workshift';
import { Component, OnInit, ViewChild } from '@angular/core';
import {CommonModule} from '@angular/common';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { WorkshiftService } from '../services/workshift.service';
import { UsersService } from '../services/users.service';

@Component({
  selector: 'app-list-workshifts',
  standalone: true,
  imports: [HttpClientModule, CommonModule, MaterialModule, RouterModule, RouterLink, RouterOutlet],
  templateUrl: './list-workshifts.component.html',
  styleUrl: './list-workshifts.component.css',
  providers: [WorkshiftService,UsersService]
})
export class ListWorkshiftsComponent implements OnInit{

  workshifts = new MatTableDataSource<Workshift>();
  isManager: Boolean = false;


  displayedColumns: string[] = ['name', 'startingHour', 'endingHour', 'edit', 'delete'];

  paginator: MatPaginator;

  constructor(private UsersService: UsersService, private workshiftService: WorkshiftService, private route: Router, private toastr: ToastrService) { }

  async ngOnInit(): Promise<void> {
    this.loadData();
    await this.checkIfManager();
    console.log("Es MANAGER? " + this.isManager);
  };

  loadData(){
    this.workshiftService.listWorkshifts().subscribe((data) => {
      this.workshifts = new MatTableDataSource<Workshift>(data);
      this.workshifts.paginator = this.paginator;
    });
  }

  deleteWorkshift(WorkshiftId: any)
  {
    this.workshiftService.deleteWorkshiftById(WorkshiftId)
    .subscribe(data => {
        setTimeout(() => {
          this.workshiftService.listWorkshifts()
          .subscribe((data:any) => {
            this.workshifts = data;
            this.toastr.success('Turno borrado correctamente')
          });
        },1000);
    });
  }

  addWorkshift(): void{
    this.route.navigate(['add-workshift']);
  }

  // Custom filter predicate to filter across all columns
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    // this.workshifts.filter = filterValue.trim().toLowerCase();
    this.workshifts.filterPredicate = (data: Workshift, filter: string) => {
      const values = Object.values(data).map(value => value.toString().toLowerCase());
      return values.some(value => value.includes(filter));
    };
    this.workshifts.filter = filterValue;
  }

  async checkIfManager() {
      try {
          const data = await this.UsersService.checkIfManager(sessionStorage['username']).toPromise();
          this.isManager = data.is_manager;
      } catch (error) {
          console.error("Error checking if manager:", error);
      }
  }

}
