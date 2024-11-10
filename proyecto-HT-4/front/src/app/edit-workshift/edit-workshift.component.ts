import {} from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule, RouterLink, RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { WorkshiftService } from '../services/workshift.service';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { HttpClientModule } from '@angular/common/http';


@Component({
  selector: 'app-edit-workshift',
  standalone: true,
  imports: [MaterialModule, RouterModule, RouterLink, RouterOutlet, NgxMaterialTimepickerModule, HttpClientModule],
  templateUrl: './edit-workshift.component.html',
  styleUrl: './edit-workshift.component.css',
  providers: [WorkshiftService]
})
export class EditWorkshiftComponent implements OnInit{

  angForm : FormGroup;
  crd: any;
  error: any;
  subscription: any;
  workshift: any;
  id: any;
  success: any;

  constructor(
    private fb: FormBuilder,
    private route: Router,
    private workshiftService:  WorkshiftService,
    private activateRoute: ActivatedRoute,
    private toastr: ToastrService
  ){

    this.angForm = this.fb.group({

      id: [''],
      name: ['', Validators.required],
      startingHour: ['', Validators.required],
      endingHour: ['', Validators.required],
    })

    this.subscription = this.activateRoute.paramMap
    .subscribe(params => {
      this.id = params.get('id');
    })
  }

  ngOnInit(): void {
    this.getWorkshift(this.id)
  }

  getWorkshift(id: number): void{
    this.workshiftService.getWorkshiftById(id).subscribe(
     (res:any) => {
      this.workshift = res;
      this.angForm.patchValue(this.workshift)
     },
     (err) => {
        this.error = err;
     }
    );
  }

  editData(){
    if(this.angForm.valid){
      this.workshiftService.updateWorkshift(this.workshift.id, this.angForm.value.name,
        this.angForm.value.startingHour, this.angForm.value.endingHour)
      .subscribe(
        res => {
          this.workshift = res;
          this.toastr.success('Actualizado correctamente');
          this.route.navigate(['/list-workshifts'])
        }
      );
    }
    else{
      this.toastr.warning('Introducir datos')
    }
  }

}
