import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { ChangeWKSRequest } from '../models/change_wks';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { ChangeWKSRequestService } from '../services/change_wks_request.service';
import { DatePipe } from '@angular/common';
import { UsersService } from '../services/users.service';

@Component({
  selector: 'app-list-wks-change-requests',
  standalone: true,
  imports: [HttpClientModule, CommonModule, MaterialModule, RouterModule, RouterLink, RouterOutlet],
  templateUrl: './list-wks-change-requests.component.html',
  styleUrl: './list-wks-change-requests.component.css',
  providers: [ChangeWKSRequestService, DatePipe, UsersService]
})
export class ListWksChangeRequestsComponent {

  change_wks_requests = new MatTableDataSource<ChangeWKSRequest>();

  @ViewChild(MatPaginator) paginator: MatPaginator;

  isManager: Boolean = false;

  displayedColumns: string[] = [ /*'id', 'user_id', */'date', 'wks_old', 'wks_new', 'status', 'accept', 'reject'];

  constructor(private service: ChangeWKSRequestService, private route: Router, private toastr: ToastrService, private datePipe: DatePipe, private UsersService: UsersService) {
        this.change_wks_requests.filter = '';
  }

  async ngOnInit(): Promise<void> {
      this.loadData();
      await this.checkIfManager();
  };

    loadData(){
      this.service.listChangeWKSRequestByUser(sessionStorage.getItem('username')).subscribe((data) => {
       data.forEach((wks) => {
                      console.log(wks.date);
                      // Convertimos los strings a fechas si es necesario
                       const date = new Date(wks.date);

                       // Restamos un día a la fecha
                       date.setDate(date.getDate() - 1);

                       // Formateamos las fechas como día, mes y año
                       wks.date = this.datePipe.transform(date, 'dd/MM/yyyy', 'es');
                   }
               );
        this.change_wks_requests = new MatTableDataSource<ChangeWKSRequest>(data);
        this.change_wks_requests.paginator = this.paginator;
      });
    }

    // Custom filter predicate to filter across all columns
    applyFilter(event: Event) {
      const filterValue = (event.target as HTMLInputElement).value;
      this.change_wks_requests.filterPredicate = (data: ChangeWKSRequest, filter: string) => {
        const values = Object.values(data).map(value => value.toString().toLowerCase());
        return values.some(value => value.includes(filter));
      };
      this.change_wks_requests.filter = filterValue;
    }

    accept(id: any){
       this.service.acceptChangeWKSRequest(id).subscribe(
         (data) =>
         {
           console.log(data);
         });
       this.loadData();
    }

    reject(id: any){
      this.service.rejectChangeWKSRequest(id).subscribe(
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
