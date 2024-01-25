import { Workshift } from './../../models/workshift';
import { Component, OnInit } from '@angular/core';
import {CommonModule} from '@angular/common';
import { first } from 'rxjs';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { NgFor } from '@angular/common';
import { WorkshiftService } from '../../services/workshift.service';

@Component({
  selector: 'app-list-workshifts',
  standalone: true,
  imports: [HttpClientModule, CommonModule,  RouterModule, RouterLink, RouterOutlet],
  templateUrl: './list-workshifts.component.html',
  styleUrl: './list-workshifts.component.css',
  providers: [WorkshiftService]
})
export class ListWorkshiftsComponent implements OnInit{

  workshifts: any;

  constructor(private workshiftService: WorkshiftService, private route: Router) { }

  ngOnInit(): void {
    
    this.workshiftService.listWorkshifts()
    .subscribe((data: any) => {
       this.workshifts = data
      //  console.log(this.workshifts)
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
