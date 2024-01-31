import { HttpClient, HttpClientModule } from '@angular/common/http';
import { UsersService } from '../../services/users.service';
import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { Router } from '@angular/router';
import { first } from 'rxjs';
import { ToastrService, provideToastr } from 'ngx-toastr';
import { provideAnimations } from '@angular/platform-browser/animations';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, HttpClientModule],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.css',
  providers: [UsersService]
})
export class AddUserComponent{
  angForm : FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: Router,
    private userService:  UsersService,
    private httpClient: HttpClient,
    private toastr: ToastrService
  ){
    this.angForm = this.fb.group({

      name: ['', Validators.required],
      lastName: ['', Validators.required],
      username: ['', Validators.required],
      mail: ['', Validators.required],
      password: ['', Validators.required],
      dni: ['', Validators.required],
      dateOfBirth: ['', Validators.required],      
      phone: ['', Validators.required]

    })
  }

  postdata(){
    if(this.angForm.valid){
      this.toastr.success('Datos introducidos')
    }
    this.userService.addUser(this.angForm.value.name, this.angForm.value.lastName, this.angForm.value.username, this.angForm.value.mail, 
      this.angForm.value.password, this.angForm.value.dni, this.angForm.value.dateOfBirth, this.angForm.value.phone).
    pipe(first())
    .subscribe( data => {
        this.route.navigate(['list-users']);
    },
    error => {
  
    });

  } 

}
