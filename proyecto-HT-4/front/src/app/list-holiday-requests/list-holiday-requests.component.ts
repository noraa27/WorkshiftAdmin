import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import {} from '@angular/common/http';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { HolidayRequest } from '../models/holiday_request';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { HolidayRequestService } from '../services/holiday_request.service';
import { DatePipe } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';


@Component({
  selector: 'app-list-holiday-requests',
  standalone: true,
  imports: [ CommonModule, MaterialModule, RouterModule, RouterLink, RouterOutlet, HttpClientModule],
  templateUrl: './list-holiday-requests.component.html',
  template: '<td>EDIT <button (click)="acceptHoliday(holiday.id)">Delete</button></td>',
  styleUrl: './list-holiday-requests.component.css',
  providers: [HolidayRequestService, DatePipe]
})
export class ListHolidayRequestsComponent {

  holiday_requests = new MatTableDataSource<HolidayRequest>();

  displayedColumns: string[] = [ 'id', 'user_id', 'start_time', 'end_time', 'status', 'accept', 'reject'];

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private holidayRequestService: HolidayRequestService, private route: Router, private toastr: ToastrService, private datePipe: DatePipe) {
      this.holiday_requests.filter = '';
  }

  ngOnInit(): void {
    this.loadData();
  };

  loadData(){
    status = "PENDING";
    this.holidayRequestService.listHolidayRequestByUser(sessionStorage.getItem('username')).subscribe((data) => {
      console.log(data)
       data.forEach((holiday) => {
              holiday.start_date = this.datePipe.transform(holiday.start_date, 'EEEE', 'UTC', 'es');
              holiday.end_date = this.datePipe.transform(holiday.start_date, 'EEEE', 'UTC', 'es');
            });
       //data.forEach((holiday) => {
       //       holiday.start_time = this.datePipe.transform(holiday.start_time, 'EEEE', 'UTC', 'es');
       //       holiday.end_time = this.datePipe.transform(holiday.end_time, 'EEEE', 'UTC', 'es');
       //});
      this.holiday_requests = new MatTableDataSource<HolidayRequest>(data);
      this.holiday_requests.paginator = this.paginator;
    });
  }

  // Custom filter predicate to filter across all columns
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.holiday_requests.filterPredicate = (data: HolidayRequest, filter: string) => {
      const values = Object.values(data).map(value => value.toString().toLowerCase());
      return values.some(value => value.includes(filter));
    };
    this.holiday_requests.filter = filterValue;
  }

  accept(id: any){
     this.holidayRequestService.acceptHolidayRequest(id).subscribe(
       (data) =>
       {
         console.log(data);
       });
     this.loadData();
  }

  reject(id: any){
    this.holidayRequestService.rejectHolidayRequest(id).subscribe(
      (data) =>
      {
        console.log(data);
      });
    this.loadData();
  }

}
