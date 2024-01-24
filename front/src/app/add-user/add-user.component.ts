import { HttpClient, HttpClientModule } from '@angular/common/http';
import { UsersService } from './../users.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { Router } from '@angular/router';
import { first } from 'rxjs';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, HttpClientModule],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.css',
  providers: [UsersService]
})
export class AddUserComponent implements OnInit{
  angForm : FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: Router,
    private userService:  UsersService,
    private httpClient: HttpClient,
  ){
    this.angForm = this.fb.group({

      name: ['', Validators.required],
      lastName: ['', Validators.required],
      dni: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      mail: ['', Validators.required],
      phone: ['', Validators.required]

    })
  }

  ngOnInit(): void {
    
  }

  postdata(form:any){
    this.userService.addUser(this.angForm.value.name, this.angForm.value.lastName, 
      this.angForm.value.dni, this.angForm.value.dateOfBirth, this.angForm.value.mail, this.angForm.value.phone).
    pipe(first())
    .subscribe( data => {
        this.route.navigate(['list-users']);
    },
    error => {
  
    });
    // console.log("Hello from user form")
    console.log(this.angForm.value.name)

  }

}
