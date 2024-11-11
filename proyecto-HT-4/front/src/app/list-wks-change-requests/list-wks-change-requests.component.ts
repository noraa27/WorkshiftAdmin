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
import { forkJoin } from 'rxjs';
import { tap } from 'rxjs/operators';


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

   userNames: { [key: number]: string } = {};

  displayedColumns: string[] = [ /*'id', 'user_id', */'date', 'user_name', 'wks_old', 'wks_new', 'status', 'accept', 'reject'];

  constructor(private service: ChangeWKSRequestService, private route: Router, private toastr: ToastrService, private datePipe: DatePipe, private userService: UsersService) {
        this.change_wks_requests.filter = '';
  }

  async ngOnInit(): Promise<void> {
      await this.checkIfManager();
      this.loadData();
  };

  loadData() {
    let username = sessionStorage.getItem('username');
    console.log("ismanager ", this.isManager)
       this.service.listChangeWKSRequestByUser(sessionStorage.getItem('username')).subscribe((data) => {
      const userNames = {};  // Objeto para almacenar los nombres de usuario

      // Utilizamos un array de observables para cargar todos los nombres de usuario
      const userObservables = data.map((wks) => {
        return this.userService.getUserbyId(wks.user_id).pipe(
          tap((user) => {
            // Guardamos el nombre del usuario con su user_id como clave
            userNames[wks.user_id] = user.name + " " + user.lastName;

            // Actualizamos el nombre del usuario en la solicitud
            wks.user_name = user.name + " " + user.lastName;
          })
        );
      });

      // Esperamos a que todos los observables se completen
      forkJoin(userObservables).subscribe({
        next: () => {
           // Ahora que todos los nombres de usuario han sido cargados, actualizamos los datos
            data.forEach((wks) => {
              // Convertimos las fechas a un formato adecuado
              const date = new Date(wks.date);
              wks.date = this.datePipe.transform(date, 'dd/MM/yyyy', 'es');
            });

            // Actualizamos la tabla con los datos finales
            this.change_wks_requests = new MatTableDataSource<any>(data);
            this.change_wks_requests.paginator = this.paginator;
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
         this.loadData(); // Recarga la lista de solicitudes
       });
  }

  reject(id: any){
    this.service.rejectChangeWKSRequest(id).subscribe(
      (data) =>
      {
        console.log(data);
        this.loadData(); // Recarga la lista de solicitudes
      });
  }

   async checkIfManager() {
        try {
          const data = await this.userService.checkIfManager(sessionStorage['username']).toPromise();
          this.isManager = data.is_manager;
      } catch (error) {
          console.error("Error checking if manager:", error);
      }
   }


}
