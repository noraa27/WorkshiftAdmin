import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { Router } from '@angular/router';
import { first } from 'rxjs';
import { WorkshiftService } from '../../services/workshift.service';

@Component({
  selector: 'app-add-workshift',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, HttpClientModule],
  templateUrl: './add-workshift.component.html',
  styleUrl: './add-workshift.component.css',
  providers: [WorkshiftService]
})
export class AddWorkshiftComponent {

  angForm : FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: Router,
    private workshiftService:  WorkshiftService,
    private httpClient: HttpClient,
  ){
    this.angForm = this.fb.group({

      name: ['', Validators.required],
      startingHour: ['', Validators.required],
      endingHour: ['', Validators.required]
    })
  }

  postdata(form:any){
    this.workshiftService.addWorkshift(this.angForm.value.name, this.angForm.value.startingHour, 
      this.angForm.value.endingHour).
    pipe(first())
    .subscribe( data => {
        this.route.navigate(['list-workshifts']);
    },
    error => {
  
    });

}


}