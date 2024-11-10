import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UsersService } from '../services/users.service'; // Asegúrate de importar tu servicio
import { Router } from '@angular/router';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import {} from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-modal-selection',
  standalone: true,
  imports: [MatDialogModule, CommonModule, HttpClientModule],
  providers: [UsersService],
  templateUrl: './modal-selection.component.html',
  styleUrl: './modal-selection.component.css'
})
export class ModalSelectionComponent implements OnInit {


  selectedDate: any;
  hasAssignedShift: boolean = false;
  hasAssignedHoliday: boolean = false;
  multipleDays: boolean = false;


   constructor(
     private dialogRef: MatDialogRef<ModalSelectionComponent>,
     private userService: UsersService,
     private router: Router,
     private dialog: MatDialog,
     private toastr: ToastrService,
     @Inject(MAT_DIALOG_DATA) public data: any, // Recibe selectedDates y cualquier otra información<

   ) {
      this.selectedDate = this.data.start;
      this.multipleDays = this.data.multiple;
     }

    ngOnInit(): void {
      console.log("date captures: ", this.selectedDate)
       // Comprueba si hay un turno asignado en la fecha seleccionada
       this.onDateSelect(this.selectedDate);
    }

/*
    checkForAssignedShift(title: any): void {
      // Realiza la lógica para comprobar si hay un turno asignado (por ejemplo, llamando a un servicio)
      // Suponiendo que has creado una función que lo verifique:
      // this.hasAssignedShift = this.checkShiftForDate(date);
      // Aquí simulamos el resultado con un valor de ejemplo:


      if(this.data.title == 'Vacaciones'){
        this.hasAssignedShift = false; // Cambiar según el resultado de la verificación
      }
    }
*/
    onDateSelect(date: Date) {
      this.selectedDate = date;
      console.log("antes de llamar")
      // Verifica la disponibilidad de vacaciones y turnos para el día seleccionadoc
      this.userService.checkAvailability(sessionStorage.getItem('user_id'), this.selectedDate).subscribe(result => {
        // 'result' debe contener información sobre turnos y vacaciones
        this.hasAssignedShift = result.hasShift;
        this.hasAssignedHoliday = result.hasVacation;
        console.log("result: ", result);
        if (result.hasShift == true) {
            // Si hay turno
            this.redirectToChangeShift();
        } else {
          // Si hay vacaciones
          this.redirectToAddVacation();
        }
      });
    }

    openModal() {
      const dialogRef = this.dialog.open(ModalSelectionComponent, {
            data: {
              selectedDate: this.selectedDate.start

            }
          });

      dialogRef.afterClosed().subscribe(result => {
        // Maneja cualquier lógica después de cerrar el modal si es necesario
      });
    }

    selectRequest(requestType: string): void {
        if (requestType === 'shiftChange' && !this.hasAssignedShift) {
          this.toastr.info('No hay turno asignado en esta fecha para realizar un cambio.');
          return;
        }
        // Envía el tipo de petición seleccionado al componente padre y cierra el modal
        this.dialogRef.close(requestType);
    }

     redirectToAddVacation(){

     }

     redirectToChangeShift(){

     }

}
