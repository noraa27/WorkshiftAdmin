import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { CommonModule } from '@angular/common';
import { AsyncSubject, BehaviorSubject, Observable, Subject } from 'rxjs';
import { UsersService } from '../services/users.service';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { provideNativeDateAdapter } from '@angular/material/core';
import { Workshift } from '../models/workshift';
import { MatSelectModule } from '@angular/material/select';
import { MatSelectChange } from '@angular/material/select'; // Importa MatSelectChange
import { ChangeWKSRequestService } from '../services/change_wks_request.service';
import { WorkshiftService } from '../services/workshift.service';
import { ActivatedRoute, Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table'; // Asegúrate de que Material Table esté importado
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-add-wks-period',
  standalone: true,
  imports: [MaterialModule, CommonModule, MatDatepickerModule, MatFormFieldModule, MatSelectModule, MatInputModule,  RouterModule, RouterLink, RouterOutlet, MatPaginator, HttpClientModule],
  templateUrl: './add-wks-period.component.html',
  styleUrl: './add-wks-period.component.css',
  providers: [ChangeWKSRequestService, WorkshiftService, provideNativeDateAdapter(), UsersService]
})
export class AddWksPeriodComponent implements OnInit{

       userName: any;
       angForm : FormGroup;
       selectedValue: any;
       workshifts$: Observable<Workshift[]>;
       subscription: any;
       id: any;
       @ViewChild(MatPaginator) paginator: MatPaginator;
       checkSubject: AsyncSubject<any> = new AsyncSubject();
       range: FormGroup;

        constructor(
           private fb: FormBuilder,
           private route: Router,
           private userService:  UsersService,
           private toastr: ToastrService,
           private wksService: WorkshiftService,
           private activateRoute: ActivatedRoute
         ){
           this.angForm = this.fb.group({
             start: [ '', Validators.compose([Validators.required, this.dateAfterToday]) ],
             end: [ '', Validators.compose([Validators.required, this.dateAfterToday]) ],
             workshift: this.fb.control('', Validators.required),

           })

           this.subscription = this.activateRoute.paramMap
               .subscribe(params => {
                 this.id = params.get('id');
               })

         }

       async ngOnInit(): Promise<void>{
             this.workshifts$ = this.wksService.listWorkshifts();
             await this.loadUser();
          }

       dateAfterToday(control: FormControl): { [key: string]: any } | null {
           const inputDate = new Date(control.value);
           const today = new Date();

           if (inputDate < today) {
             return { 'dateBeforeToday': true };
           }

           return null;
       }

       onSelect(event: MatSelectChange): void {
             const selectedValue = event.value;
             this.selectedValue = event.value;
             console.log('Selected value:', selectedValue);
             console.log( this.angForm.value.start, this.angForm.value.end)
             // Aquí puedes manejar el valor seleccionado según tus necesidades
       }

       postData(){
         this.wksService.addWorkshiftToUserForPeriod(this.selectedValue , this.id, this.angForm.value.start, this.angForm.value.end).subscribe(
            response => {
              setTimeout(() => {
                this.toastr.success('Turno añadido correctamente')
              },1000)
            },
            (error) => {
              this.toastr.error('Ha habido un problema al añadir un nuevo turno');
              console.error('Error adding member:', error);
            }
          );
       }

       async loadUser(){
         let userData = await this.userService.getUserbyId(this.id).toPromise();
         this.userName = userData.name + " " + userData.lastName;
       }


}
