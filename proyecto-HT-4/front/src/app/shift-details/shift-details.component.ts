import { Component, OnInit, Inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { WorkshiftService } from '../services/workshift.service';
import {} from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { Location } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UsersService } from '../services/users.service';
import { CommonModule } from '@angular/common';
import { provideNativeDateAdapter } from '@angular/material/core';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-shift-details',
  styleUrl: './shift-details.component.css',
  templateUrl: './shift-details.component.html',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  providers: [WorkshiftService, DatePipe, UsersService, provideNativeDateAdapter()]
})
export class ShiftDetailsComponent {
  wks: any;
  date: any;
  endFormatted: any;
  startFormatted: any;
  userID: any;
  wksID: any;
  user: any;
  isManager: Boolean = false;


  constructor(
               private toastr: ToastrService,
               private route: ActivatedRoute,
               private router: Router,
               private workshiftService: WorkshiftService,
               private userService: UsersService,
               private location: Location,
               private dialogRef: MatDialogRef<ShiftDetailsComponent>, // Inject MatDialogRef
               @Inject(MAT_DIALOG_DATA) public data: any
             ) {
               this.wks = data.event;
               this.date = data.date
             }

  async ngOnInit() {
    //console.log("wks ", this.wks);
    //console.log("date ", this.date);
    try{
      //console.log("ID " + this.wks._def.publicId);
      console.log("event: ", this.wks);
      this.wksID = Number(this.wks._def.publicId);
      this.userID = Number(this.wks._def.extendedProps.user_id);
      this.wks = this.workshiftService.getPromiseWorkshiftById(this.wksID);
      console.log("wksID ", this.wksID);
      //console.log("Datos del evento turno desde el modal ", this.wks);
      this.user = await this.userService.getPromiseUserbyId(this.userID);
      //console.log(this.user.name, this.user.last_name)
      //console.log("user:", this.user);
      await this.checkIfManager();
    }catch (error) {
      console.error("Error al cargar los datos:", error);
    }
  }

  // Implementar lógica para eliminar o modificar
  deleteWKS() {
    if (confirm('¿Estás seguro de que quieres eliminar este turno?')) {
      const fechaStr = this.date;

      // Convertir a una fecha en formato reconocible por JavaScript
      const partes = fechaStr.split(' ');
      const dia = partes[1];
      const mes = partes[2];
      const año = partes[3];

      // Mapa para convertir meses en español a números
      const meses = {
          'ene': '01',
          'feb': '02',
          'mar': '03',
          'abr': '04',
          'may': '05',
          'jun': '06',
          'jul': '07',
          'ago': '08',
          'sep': '09',
          'oct': '10',
          'nov': '11',
          'dic': '12'
      };

      // Formatear la fecha en formato YYYY-MM-DD
      const fechaFormateada = `${año}-${meses[mes]}-${dia.padStart(2, '0')}`;
      console.log(this.wksID, this.userID, fechaFormateada);

      this.workshiftService.deleteWorkshiftToUser(this.wksID, this.userID, fechaFormateada).subscribe(
        () => {
          this.toastr.success('Turno eliminado correctamente');
          this.dialogRef.close(); // Close the dialog after success
        },
        (error) => {
                this.toastr.error('No se ha podido eliminar');
                this.dialogRef.close(); // Close the dialog after success
                console.error('Error deleting shift:', error);
        }
      );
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
