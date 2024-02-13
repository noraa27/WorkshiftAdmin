import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule, RouterLink, RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { UsersService } from '../services/users.service';

@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [MaterialModule, HttpClientModule, RouterModule, RouterLink, RouterOutlet],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.css',
  providers: [UsersService]
})
export class EditUserComponent implements OnInit{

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
      name: ['', Validators.required],
      lastName: ['', Validators.required],
      username: ['', Validators.required],
      mail: ['', Validators.required],
      password: ['', Validators.required],
      dni: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      phone: ['', Validators.required]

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
      console.log(res)
      this.angForm.patchValue(this.user)
     },
     (err) => {
        this.error = err;
     }
    );
  }

  editData(angForm:any){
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

}
