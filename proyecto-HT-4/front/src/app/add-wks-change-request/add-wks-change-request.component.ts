import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { CommonModule } from '@angular/common';
import { AsyncSubject, BehaviorSubject, Observable, Subject } from 'rxjs';
import { ChangeWKSRequestService } from '../services/change_wks_request.service';
import { WorkshiftService } from '../services/workshift.service';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { provideNativeDateAdapter } from '@angular/material/core';
import { Workshift } from '../models/workshift';
import { MatSelectModule } from '@angular/material/select';
import { MatSelectChange } from '@angular/material/select'; // Importa MatSelectChange
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';


@Component({
  selector: 'app-add-wks-change-request',
  standalone: true,
  imports: [MaterialModule, HttpClientModule, CommonModule, MatDatepickerModule, MatFormFieldModule, MatInputModule, MatSelectModule, ReactiveFormsModule],
  templateUrl: './add-wks-change-request.component.html',
  styleUrl: './add-wks-change-request.component.css',
  providers: [ChangeWKSRequestService, WorkshiftService, provideNativeDateAdapter()]
})
export class AddWksChangeRequestComponent  implements OnInit{

  angForm : FormGroup;
  checkSubject: AsyncSubject<any> = new AsyncSubject();

  workshifts$: Observable<Workshift[]>;

  constructor(
     private fb: FormBuilder,
     private route: Router,
     private service:  ChangeWKSRequestService,
     private wksService: WorkshiftService,
     private toastr: ToastrService
  ){
    this.angForm = this.fb.group({
      date: this.fb.control('', Validators.compose([Validators.required, this.dateAfterToday])),
      wks_old: this.fb.control('', Validators.compose([Validators.required])),
      wks_new: this.fb.control('', Validators.compose([Validators.required])),
    })
  }

  onSelect(event: MatSelectChange): void {
      const selectedValue = event.value;
      console.log('Selected value:', selectedValue);
      console.log( this.angForm.value.date, this.angForm.value.wks_old, this.angForm.value.wks_new)
      // Aquí puedes manejar el valor seleccionado según tus necesidades
  }


   ngOnInit(){
      this.workshifts$ = this.wksService.listWorkshifts();
   }


  postdata(){
    if(this.angForm.valid){
      this.service.addChangeWKSRequest(
        sessionStorage.getItem('username'),
        this.angForm.value.date,
        this.angForm.value.wks_old,
        this.angForm.value.wks_new
      ).subscribe(
        res => {
          this.toastr.success('New change workshift request added');
          this.route.navigate(['list-wks-change-requests']);
        },
        error => {
          this.toastr.error('Error: Invalid data');
        }
      );
    }
    else{
      this.toastr.warning('Please introduce date');
    }
  }



  dateAfterToday(control: FormControl): { [key: string]: any } | null {
    const inputDate = new Date(control.value);
    const today = new Date();

    if (inputDate < today) {
      return { 'dateAfterToday': true };
    }

    return null;
  }


}
