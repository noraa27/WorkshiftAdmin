import { Workshift } from './../../models/workshift';
import { Component, OnInit, ViewChild } from '@angular/core';
import {CommonModule} from '@angular/common';
import { first } from 'rxjs';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { NgFor } from '@angular/common';
import { WorkshiftService } from '../../services/workshift.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-list-workshifts',
  standalone: true,
  imports: [HttpClientModule, CommonModule,  RouterModule, RouterLink, RouterOutlet, MatTableModule, MatPaginatorModule, MatButtonModule],
  templateUrl: './list-workshifts.component.html',
  styleUrl: './list-workshifts.component.css',
  providers: [WorkshiftService]
})
export class ListWorkshiftsComponent implements OnInit{

  workshifts = new MatTableDataSource<Workshift>();

  displayedColumns: string[] = ['name', 'startingHour', 'endingHour', 'action'];

  paginator: MatPaginator;

  constructor(private workshiftService: WorkshiftService, private route: Router) { }

  ngOnInit(): void {    
    this.loadData();
  };
  
  loadData(){
    this.workshiftService.listWorkshifts().subscribe((data) => {
      this.workshifts = new MatTableDataSource<Workshift>(data);
      this.workshifts.paginator = this.paginator;
    });
  }

  deleteWorkshift(WorkshiftId: any)
  {
    this.workshiftService.deleteWorkshift(WorkshiftId)
    .subscribe(data => {
        setTimeout(() => {
          this.workshiftService.listWorkshifts()
          .subscribe((data:any) => {
            this.workshifts = data;
          });
        },6000);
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

}
