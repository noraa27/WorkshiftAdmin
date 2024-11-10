import { Component, OnInit, Inject } from '@angular/core';
import { HolidaysService } from '../services/holidays.service';
import {} from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { Location } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UsersService } from '../services/users.service';
import { ActivatedRoute, Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';


@Component({
  selector: 'app-vacation-details',
  templateUrl: './vacation-details.component.html',
  styleUrls: ['./vacation-details.component.css'],
  standalone: true,
  imports: [ CommonModule, RouterOutlet, HttpClientModule],
  providers: [HolidaysService, DatePipe, UsersService]
})
export class VacationDetailsComponent implements OnInit {
  vacation: any;
  startDate: any;
  endDate: any;
  holidayID: any;
  user: any;
  isManager: Boolean = false;

  constructor(
               private toastr: ToastrService,
               private holidayService: HolidaysService,
               private userService: UsersService,
               private datePipe: DatePipe,
               private location: Location,
               private dialogRef: MatDialogRef<VacationDetailsComponent>, // Inject MatDialogRef
               @Inject(MAT_DIALOG_DATA) public data: any,
               private route: Router,
             ) {
               this.vacation = data.event;
               this.holidayID = data.event._def.publicId;
               this.startDate = data.startDate;
               this.endDate = data.endDate;
               }

  async ngOnInit(): Promise<void> {
    try {
      console.log("vacation: ", this.vacation);
      this.vacation = await this.holidayService.getPromiseHolidaybyId(this.holidayID);
      console.log("Datos del evento vacaciones desde el modal ", this.vacation);
      console.log("holidayID", this.holidayID);

      this.user = await this.userService.getPromiseUserbyId(this.vacation.user_id);
      //console.log(this.user.name, this.user.last_name)
      console.log("user:", this.user);
      await this.checkIfManager();
    } catch (error) {
      console.error("Error al cargar los datos:", error);
    }
  }

  // Implementar lógica para eliminar o modificar
  deleteVacation() {
    if (confirm('¿Estás seguro de que quieres eliminar estas vacaciones?')) {
      this.holidayService.deleteHolidayById(this.vacation.id).subscribe(
      () => {
        this.toastr.success('Periodo de vacaciones eliminado correctamente');
        this.dialogRef.close(); // Close the dialog after success
      },
      (error) => {
        this.toastr.error('No se puede eliminar. Dependencias existentes')
        this.dialogRef.close(); // Close the dialog after error
        console.error('Error deleting vacation:', error);
      }
    )
    }
  }

   backToCalendar(){
     console.log('Cerrando modal con éxito');
     this.dialogRef.close({ success: true });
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
