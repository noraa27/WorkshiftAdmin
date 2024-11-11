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
     if (this.selectedUser && this.selectedShift) {
       this.dialogRef.close({ user: this.selectedUser, selectedShift: this.selectedShift });

       console.log("Fechas recibidas ", this.data.selectedDates);

       const start = this.data.selectedDates[0].start;
       const end = this.data.selectedDates[0].end;

       // Comprobamos si hay más de un día seleccionado
       if (start.getTime() !== end.getTime()) {
         let range_dates = this.getDatesInRange(start, end);
         console.log("Recibo más de un día");

         range_dates.forEach((date) => {
           // Convertir a formato string 'YYYY-MM-DD'
           const localDateString = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;

           this.workshiftService.addWorkshiftToUser(this.selectedShift.id, this.selectedUser.id, localDateString).subscribe(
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
       } else {
         console.log("Recibo un solo día");

         const singleDateString = `${start.getFullYear()}-${(start.getMonth() + 1).toString().padStart(2, '0')}-${start.getDate().toString().padStart(2, '0')}`;

         this.workshiftService.addWorkshiftToUser(this.selectedShift.id, this.selectedUser.id, singleDateString).subscribe(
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
       const formattedDate = currentDate.toISOString().split('T')[0];
       // Agregar la fecha al array
       dates.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate()));
       // Incrementa el día
       currentDate.setDate(currentDate.getDate() + 1);
     }
     console.log("rango de fechas ", dates)
     return dates;
   }

}
