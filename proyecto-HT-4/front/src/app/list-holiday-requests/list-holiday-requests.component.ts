import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { HolidayRequest } from '../models/holiday_request';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { HolidayRequestService } from '../services/holiday_request.service';
import { DatePipe } from '@angular/common';
import { UsersService } from '../services/users.service';


@Component({
  selector: 'app-list-holiday-requests',
  standalone: true,
  imports: [HttpClientModule, CommonModule, MaterialModule, RouterModule, RouterLink, RouterOutlet],
  templateUrl: './list-holiday-requests.component.html',
  template: '<td>EDIT <button (click)="acceptHoliday(holiday.id)">Delete</button></td>',
  styleUrl: './list-holiday-requests.component.css',
  providers: [HolidayRequestService, DatePipe, UsersService]
})
export class ListHolidayRequestsComponent {

  holiday_requests = new MatTableDataSource<HolidayRequest>();

  isManager: Boolean = false;

  displayedColumns: string[] = [ /*'id', 'user_id',*/ 'start_time', 'end_time', 'status', 'accept', 'reject'];

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private holidayRequestService: HolidayRequestService, private route: Router, private toastr: ToastrService, private datePipe: DatePipe, private UsersService: UsersService) {
      this.holiday_requests.filter = '';
  }

  async ngOnInit(): Promise<void> {
    this.loadData();
    await this.checkIfManager();
  };

  loadData(){
    this.holidayRequestService.listHolidayRequestByUser(sessionStorage.getItem('username')).subscribe((data) => {
      console.log(data)
       data.forEach((holiday) => {
               console.log(holiday.start_time);
               // Convertimos los strings a fechas si es necesario
                const startDate = new Date(holiday.start_time);
                const endDate = new Date(holiday.end_time);

                // Formateamos las fechas como día, mes y año
                holiday.start_time = this.datePipe.transform(startDate, 'dd/MM/yyyy', 'es');
                holiday.end_time = this.datePipe.transform(endDate, 'dd/MM/yyyy', 'es');
            }
        );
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

  async checkIfManager() {
        try {
            const data = await this.UsersService.checkIfManager(sessionStorage['username']).toPromise();
            this.isManager = data.is_manager;
        } catch (error) {
            console.error("Error checking if manager:", error);
        }
  }

}
