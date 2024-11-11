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
import { UsersService } from '../services/users.service';
import { forkJoin } from 'rxjs';  // Importa forkJoin
import { tap } from 'rxjs/operators';  // Importa tap
import { DatePipe } from '@angular/common';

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

  userNames: { [key: number]: string } = {};

  displayedColumns: string[] = [ /*'id', 'user_id',*/ 'user_name', 'start_time', 'end_time', 'status', 'accept', 'reject'];

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private holidayRequestService: HolidayRequestService, private route: Router, private toastr: ToastrService, private datePipe: DatePipe, private UsersService: UsersService) {
      this.holiday_requests.filter = '';
  }

  async ngOnInit(): Promise<void> {
    this.loadData();
    await this.checkIfManager();
  };

  loadData() {
    this.holidayRequestService.listHolidayRequestByUser(sessionStorage.getItem('username')).subscribe((data) => {
      const userNames = {};  // Objeto para almacenar los nombres de usuario
      const userObservables = data.map((holiday) => {
        return this.UsersService.getUserbyId(holiday.user_id).pipe(
          tap((user) => {
            // Guardamos el nombre del usuario con su user_id como clave
            this.userNames[holiday.user_id] = user.name + " " + user.lastName;
            console.log(this.userNames[holiday.user_id]);

            // Actualizamos el nombre del usuario en la solicitud de vacaciones
            holiday.user_name = user.name + " " + user.lastName;
          })
        );
      });

      // Esperamos a que todos los observables se completen
      forkJoin(userObservables).subscribe({
        next: () => {
          // Ahora que todos los nombres de usuario han sido cargados, actualizamos los datos
          data.forEach((holiday) => {
            // Convertimos las fechas a un objeto Date
            const startDate = new Date(holiday.start_date);
            const endDate = new Date(holiday.end_date);

            // Comprobamos si las fechas son válidas
            if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
              // Usamos DatePipe para formatear las fechas a 'dd/MM/yyyy'
              holiday.start_date = this.datePipe.transform(startDate, 'dd/MM/yyyy');
              holiday.end_date = this.datePipe.transform(endDate, 'dd/MM/yyyy');
            } else {
              console.error('Fecha no válida:', holiday.start_date, holiday.end_date);
            }
          });

          // Actualizamos la tabla con los datos finales
          this.holiday_requests = new MatTableDataSource<any>(data);
          this.holiday_requests.paginator = this.paginator;
        },
        error: (err) => {
          console.error('Error al cargar los nombres de los usuarios:', err);
        }
      });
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
         this.loadData();
       });
  }

  reject(id: any){
    this.holidayRequestService.rejectHolidayRequest(id).subscribe(
      (data) =>
      {
        console.log(data);
        this.loadData();
      });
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
