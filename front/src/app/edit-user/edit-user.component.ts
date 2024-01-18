import { HttpClient, HttpClientModule } from '@angular/common/http';
import { UsersService } from './../users.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { ActivatedRoute, Router, RouterModule, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, HttpClientModule, RouterModule, RouterLink, RouterOutlet],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.css',
  providers: [UsersService]
})
export class EditUserComponent implements OnInit{

  angForm : FormGroup;
  crd: any;
  error: any;
  subscription: any;
  user: any;
  id: any;
  success: any;

  constructor(
    private fb: FormBuilder,
    private route: Router,
    private userService:  UsersService,
    private activateRoute: ActivatedRoute
  ){
    
    this.angForm = this.fb.group({
      
      id: [''],
      name: ['', Validators.required]

    })

    this.subscription = this.activateRoute.paramMap
    .subscribe(params => {
      this.id = params.get('id');
    })
  }

  ngOnInit(): void {
    this.getUser(this.id)
  }

  getUser(id: number): void{
    this.userService.getUserbyId(id).subscribe(
     (res:any) => {
      this.user = res;
      this.angForm.patchValue(this.user)
      // console.log("hola")
      // console.log(this.user.name);
     },
     (err) => {
        this.error = err;
     }
    );
  }

  editData(angForm:any){
    // console.log("hola " + angForm.value.id)
    this.userService.updateUser(angForm.value)
    .subscribe(
      (res: any) => {
        this.user = res;
        this.success = 'Updated successfully';
        // console.log(this.user)
        this.route.navigate(['/list-users'])
      },
      (err: any) => this.error = err
    );
  }


}
