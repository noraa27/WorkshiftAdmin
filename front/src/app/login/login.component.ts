import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { FormControl, FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [ReactiveFormsModule, FormsModule, FormsModule, MatFormFieldModule, MatInputModule,
     MatButtonModule, MatIconModule, HttpClientModule, MatCheckboxModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers:[AuthService]
})
export class LoginComponent{

    loggedIn!: boolean;
    /**
    * User data
    */
    userdata:any;
    /**
    * Remember control
    */
    rememberControl:boolean = false;  
    constructor(
      private service: AuthService,
      private fb: FormBuilder,
      private toastr: ToastrService,
      private router: Router,
      private http: HttpClient
    ) {
      sessionStorage.clear();
    }
  

    loginForm = this.fb.group({
      username: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required)
    });
    /**
     * Method used by user in order to be signed up in the platform
     */
    login(): void {
      if (this.loginForm.valid) {
        this.service.getUserByUsername(this.loginForm.value.username).subscribe(
          res => {
            this.userdata = res;  
            console.log(res)
            if(this.userdata.password === this.loginForm.value.password){
              if(this.userdata.status === 'AccountStatus.ACTIVATED'){
                sessionStorage.setItem('username', this.userdata.username)
                sessionStorage.setItem('name', this.userdata.name)
                sessionStorage.setItem('lastName', this.userdata.last_name)
                sessionStorage.setItem('mail', this.userdata.mail)
                sessionStorage.setItem('dni', this.userdata.dni)
                sessionStorage.setItem('dateOfBirth', this.userdata.date_of_birth)
                sessionStorage.setItem('phone', this.userdata.phone)
                this.router.navigate(['/profile'])
              }
              else{
                this.toastr.warning("Usuario incativo")
              }                            
            }else{
            this.toastr.warning("Credenciales incorrectas")
            }
            
          })
      }else {
        this.toastr.warning("Introducir credenciales")
      }
    }

    remember(checked: boolean): void{
      this.rememberControl = checked;
    }  

}

