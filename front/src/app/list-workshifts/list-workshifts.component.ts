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

@Component({
  selector: 'app-list-workshifts',
  standalone: true,
  imports: [HttpClientModule, CommonModule,  RouterModule, RouterLink, RouterOutlet, MatTableModule, MatPaginatorModule],
  templateUrl: './list-workshifts.component.html',
  styleUrl: './list-workshifts.component.css',
  providers: [WorkshiftService]
})
export class ListWorkshiftsComponent implements OnInit{

  workshifts: any;

  displayedColumns: string[] = ['name', 'startingHour', 'endingHour'];

  paginator: MatPaginator;

  constructor(private workshiftService: WorkshiftService, private route: Router) { }

  ngOnInit(): void {    
    this.loadData();
  };
  
  loadData(){
    this.workshiftService.listWorkshifts().subscribe((data) => {
      this.workshifts = new MatTableDataSource<Workshift>(data);
      this.workshifts.paginator = this.paginator;
      console.log(data)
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

}
