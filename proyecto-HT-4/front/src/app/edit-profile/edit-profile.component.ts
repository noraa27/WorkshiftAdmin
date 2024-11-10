import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { CommonModule } from '@angular/common';
import { AsyncSubject, BehaviorSubject, Observable, Subject } from 'rxjs';
import { UsersService } from '../services/users.service';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-edit-profile',
 standalone: true,
   imports: [MaterialModule, RouterModule, RouterLink, RouterOutlet, CommonModule, MatDatepickerModule, MatFormFieldModule, MatInputModule, HttpClientModule],
  templateUrl: './edit-profile.component.html',
  styleUrl: './edit-profile.component.css',
  providers: [UsersService, provideNativeDateAdapter()]
})
export class EditProfileComponent  implements OnInit{

    angForm : FormGroup;
    crd: any;
    error: any;
    subscription: any;
    user: any = {};
    id: any;
    success: any;

    constructor(
      private fb: FormBuilder,
      private route: Router,
      private userService:  UsersService,
      private activateRoute: ActivatedRoute,
      private toastr: ToastrService
    ){

      this.angForm = this.fb.group({

        id: [''],
        name: this.fb.control('', Validators.required),
        lastName: this.fb.control('', Validators.required),
        username: this.fb.control('',Validators.compose([Validators.required])),
        mail: this.fb.control('', Validators.compose([Validators.required, Validators.email])),
        password: this.fb.control('', Validators.required),
        dni: this.fb.control('', Validators.compose([Validators.required, Validators.pattern('^[1-9][0-9]{7}[A-Z]$')])),
        dateOfBirth: this.fb.control('', Validators.compose([Validators.required, this.dateBeforeToday])),
        phone: this.fb.control('', Validators.compose([Validators.required, Validators.pattern('^(0034|\\+34)?\\s?[1-9][0-9]{2}\\s?[0-9]{3}\\s?[0-9]{3}$')])),
        // ^(0034|\\+34)?\\s?[1-9][0-9]{2}\\s?[0-9]{3}\\s?[0-9]{3}$

      })

      // You can use ActivatedRoute to access route parameters.
      // For example, if your route has a parameter named id, you can access it like this:
      this.subscription = this.activateRoute.paramMap
      .subscribe(params => {
        this.id = params.get('id');
      })
      this.user.dateOfBirth = new Date(); // Assuming this is how you get the date of birth
    }

    ngOnInit(): void {
      this.getUser(this.id)
    }

    getUser(id: number): void{
      this.userService.getUserbyId(id).subscribe(
       (res:any) => {
        this.user = res;
        this.angForm.patchValue(this.user)
       },
       (err) => {
          this.error = err;
       }
      );
    }

    editData(){
      if(this.angForm.valid){
        this.userService.updateUser(this.angForm.value.id, this.angForm.value.name,
          this.angForm.value.lastName, this.angForm.value.username, this.angForm.value.mail, this.angForm.value.password, this.angForm.value.dni, this.angForm.value.dateOfBirth, this.angForm.value.phone)
        .subscribe(
          res => {
            this.user = res;
            this.toastr.success('Actualizado correctamente')
            this.route.navigate(['/list-users'])
          }
        );
      }
      else{
        this.toastr.warning('Introducir datos')
      }
    }

    dateBeforeToday(control: FormControl): { [key: string]: any } | null {
      const inputDate = new Date(control.value);
      const today = new Date();

      if (inputDate > today) {
        return { 'dateBeforeToday': true };
      }

      return null;
    }

  }
