import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormControl, FormGroup, Validators, ValidationErrors, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { CommonModule } from '@angular/common';
import { AsyncSubject, BehaviorSubject, Observable, Subject } from 'rxjs';
import { HolidayRequestService } from '../services/holiday_request.service';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-add-holiday-request',
  standalone: true,
  imports: [MaterialModule, HttpClientModule, CommonModule, MatDatepickerModule, MatFormFieldModule, MatInputModule],
  templateUrl: './add-holiday-request.component.html',
  styleUrl: './add-holiday-request.component.css',
  providers: [HolidayRequestService, provideNativeDateAdapter()]
})
export class AddHolidayRequestComponent {

  checkSubject: AsyncSubject<any> = new AsyncSubject();
  range: FormGroup;

   constructor(
      private fb: FormBuilder,
      private route: Router,
      private holidayRequestService:  HolidayRequestService,
      private toastr: ToastrService
    ){
      this.range = this.fb.group({
            start: [ '', Validators.compose([Validators.required, this.dateAfterToday]) ],
            end: [ '', Validators.compose([Validators.required, this.dateAfterToday]) ]
      });
    }

  postdata(){
    if(this.range.valid){
      //console.log("range -> " + this.range.get('start')?.value + " " + this.range.get('end')?.value)
      console.log("range -> " + this.range.get('start')?.value + " " + this.range.get('end')?.value)
      this.holidayRequestService.addHolidayRequest(sessionStorage.getItem('username') , this.range.get('start')?.value, this.range.get('end')?.value).
      subscribe( res => {
          this.toastr.success('New holiday request added');
          this.route.navigate(['list-holiday-requests']);
      }, error => {
        this.toastr.error('Error. Try with another data');
        });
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
