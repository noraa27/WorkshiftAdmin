import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { WorkshiftService } from '../services/workshift.service';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-add-workshift',
  standalone: true,
  imports: [MaterialModule, NgxMaterialTimepickerModule, HttpClientModule],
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
    private toastr: ToastrService
  ){
    this.angForm = this.fb.group({

      name: ['', Validators.required],
      startingHour: ['', Validators.required],
      endingHour: ['', Validators.required]
    })
  }

  postdata(){
    if(this.angForm.valid){
      this.workshiftService.addWorkshift(this.angForm.value.name, this.angForm.value.startingHour,
        this.angForm.value.endingHour).
      subscribe( res => {
          this.toastr.success('Turno añadido correctamente')
          this.route.navigate(['list-workshifts']);
      })
    }
    else{
      this.toastr.warning('Introducir datos');
    }
  }

}
