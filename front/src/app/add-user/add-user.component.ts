import { HttpClient, HttpClientModule } from '@angular/common/http';
import { UsersService } from '../../services/users.service';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [MaterialModule, HttpClientModule, CommonModule],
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

      name: this.fb.control('', Validators.required),
      lastName: this.fb.control('', Validators.required),
      username: this.fb.control('', Validators.required),
      mail: this.fb.control('', Validators.compose([Validators.required, Validators.email])),
      newPassword: this.fb.control('', Validators.required),
      dni: this.fb.control('', Validators.compose([Validators.required, Validators.pattern('^[1-9][0-9]{7}[A-Z]$')])),
      dateOfBirth: this.fb.control('', Validators.compose([Validators.required, this.dateBeforeToday])),      
      phone: this.fb.control('', Validators.compose([Validators.required, Validators.pattern('^(0034|\\+34)?\\s?[1-9][0-9]{2}\\s?[0-9]{3}\\s?[0-9]{3}$')])),
      // ^(0034|\\+34)?\\s?[1-9][0-9]{2}\\s?[0-9]{3}\\s?[0-9]{3}$
    })
  }

  postdata(){
    if(this.angForm.valid){
      this.userService.addUser(this.angForm.value.name, this.angForm.value.lastName, this.angForm.value.username, this.angForm.value.mail, 
        this.angForm.value.password, this.angForm.value.dni, this.angForm.value.dateOfBirth, this.angForm.value.phone).
      subscribe( res => {
          this.toastr.success('Usuario añadido correctamente');          
          this.route.navigate(['list-users']);
      });
    }
    else{
      console.log(this.angForm.get('dateOfBirth').errors)
      console.log(Validators.pattern('^(0034|\\+34)?\s?[0-9]\d{2}\s?\d{3}\s?\d{3}$'))
      this.toastr.warning('Introducir datos');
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
