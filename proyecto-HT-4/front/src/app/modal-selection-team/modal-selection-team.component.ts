import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TeamsService } from '../services/team.service';
import { HttpClientModule } from '@angular/common/http';
import { WorkshiftService } from '../services/workshift.service';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-modal-selection-team',
  standalone: true,
  imports: [MatDialogModule, MatFormFieldModule, MatSelectModule, MatButtonModule, CommonModule, FormsModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './modal-selection-team.component.html',
  styleUrl: './modal-selection-team.component.css',
  providers: [TeamsService, WorkshiftService]
})
export class ModalSelectionTeamComponent {
   selectedUser: any;
   selectedShift: any;
   users: any[] = []; // Lista de usuarios que se puede cargar desde el backend o pasar como @Input
   workshifts: any[] = [];

   constructor(
     public dialogRef: MatDialogRef<ModalSelectionTeamComponent>,
     @Inject(MAT_DIALOG_DATA) public data: any, // Recibe selectedDates y cualquier otra información<
     private teamService:  TeamsService,
     private workshiftService: WorkshiftService,
     private toastr: ToastrService,
   ) {}

   ngOnInit(): void {
     // Aquí puedes cargar la lista de usuarios (si no se pasa desde el componente padre)
     this.loadUsers(this.data.teamID);
     this.loadWorkshifts();
   }

   loadUsers(teamID: number): void{
       this.teamService.getMembers(teamID).subscribe(
         (res:any) =>{
            this.users = res;
         }
       )
   }

   loadWorkshifts(): void{
      this.workshiftService.listWorkshifts().subscribe((data) => {
            this.workshifts = data;
      });
   }
/*
   onConfirm(): void {
     if (this.selectedUser && this.selectedShift) {  //Añadimos el turno en un rango de fechas
       // Envía el usuario seleccionado y tipo de turno de vuelta al componente padre
       this.dialogRef.close({ user: this.selectedUser, selectedShift: this.selectedShift });
       this.toastr.success(' user:' + this.selectedUser.name + ' , selectedShift: ' + this.selectedShift.name );
       if(this.data.selectedDates.length > 1){
         console.log("Recibo mas de un dia");
         this.data.selectedDates.forEach((date) =>{
              console.log(this.selectedShift.id , this.selectedUser.id, date.start);
              this.workshiftService.addWorkshiftToUser(this.selectedShift.id , this.selectedUser.id, date.start).subscribe(
                 response => {
                   setTimeout(() => {
                     this.toastr.success('Turno añadido correctamente')
                   },1000)
                 },
                 (error) => {
                   this.toastr.error('Turno existente. Pruebe con otra fecha');
                   console.error('Error adding member:', error);
                 }
              );
           })
       }
       else{  // Solo añadimos un turno
         this.workshiftService.addWorkshiftToUser(this.selectedShift.id , this.selectedUser.id, this.data.selectedDates[0].start).subscribe(
            response => {
              setTimeout(() => {
                this.toastr.success('Turno añadido correctamente')
              },1000)
            },
            (error) => {
              this.toastr.error('Turno existente. Pruebe con otra fecha');
              console.error('Error adding member:', error);
            }
         );
       }
     } else {
       console.log('Debe seleccionar un usuario y un tipo de turno');
       this.toastr.warning('Debe seleccionar un usuario y un tipo de turno');
       console.log(this.data)
     }
   }
*/

   onConfirm(): void {
     if (this.selectedUser && this.selectedShift) {  // Si se selecciona usuario y turno
       // Cerrar el modal con los datos seleccionados
       this.dialogRef.close({ user: this.selectedUser, selectedShift: this.selectedShift });

       //this.toastr.success('Usuario: ' + this.selectedUser.name + ' , Turno: ' + this.selectedShift.name);

       console.log("Fechas recibidas ",this.data.selectedDates)

       const start = this.data.selectedDates[0].start;
       const end = this.data.selectedDates[0].end;

       // Comprobamos si hay más de un día seleccionado
       if (start != end) {
         let range_dates = this.getDatesInRange(start, end);
         console.log("Recibo más de un día");
         range_dates.forEach((date) => {
           // Aquí ajustamos la fecha en caso de que sea necesario
           // Verificamos si el turno ya existe para esa fecha
           this.workshiftService.addWorkshiftToUser(this.selectedShift.id, this.selectedUser.id, date).subscribe(
             (response) => {
               setTimeout(() => {
                 this.toastr.success('Turno añadido correctamente');
               }, 1000);
             },
             (error) => {
               this.toastr.error('Turno existente. Pruebe con otra fecha');
               console.error('Error añadiendo turno:', error);
             }
           );
         });
       } else {  // Solo añadimos un turno para un solo día
         console.log("Recibo un solo día");
         let singleDate = new Date(this.data.selectedDates[0].start);  // Crear el objeto Date a partir del string de la fecha
         // Sumar un día
         singleDate.setDate(singleDate.getDate() + 1);  // Esto le suma un día a la fecha
         this.workshiftService.addWorkshiftToUser(this.selectedShift.id, this.selectedUser.id, singleDate).subscribe(
           (response) => {
             setTimeout(() => {
               this.toastr.success('Turno añadido correctamente');
             }, 1000);
           },
           (error) => {
             this.toastr.error('Turno existente. Pruebe con otra fecha');
             console.error('Error añadiendo turno:', error);
           }
         );
       }
     } else {
       // Si no se selecciona usuario o turno
       this.toastr.warning('Debe seleccionar un usuario y un tipo de turno');
       console.log(this.data);
     }
   }


   onCancel(): void {
     this.dialogRef.close(); // Cerrar sin enviar datos
   }

   getDatesInRange(startDate: Date, endDate: Date): Date[] {
     const dates = [];
     let currentDate = new Date(startDate);

     // Asegurarnos de que la fecha de inicio esté al menos igual que la fecha de fin
     while (currentDate <= endDate) {
       // Agregar la fecha al array
       dates.push(new Date(currentDate));
       // Incrementar un día
       currentDate.setDate(currentDate.getDate() + 1);
     }
     return dates;
   }

}
