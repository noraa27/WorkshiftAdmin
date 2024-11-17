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
import { UsersService } from '../services/users.service';


@Component({
  selector: 'app-login',
  standalone:true,
  imports: [ReactiveFormsModule, FormsModule, FormsModule, MatFormFieldModule, MatInputModule,
     MatButtonModule, MatIconModule, HttpClientModule, MatCheckboxModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers:[AuthService, UsersService]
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
      private userService: UsersService,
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

     /*
    login(): void {
      if (this.loginForm.valid) {
        this.service.getUserByUsername(this.loginForm.value.username).subscribe(
          res => {
            this.userdata = res;
            if(this.userdata.password === this.loginForm.value.password){
              if(this.userdata.status === 'AccountStatus.ACTIVATED'){
                sessionStorage.setItem('user_id', this.userdata.id)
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
                this.toastr.warning("Usuario inactivo")
              }
            }else{
            this.toastr.warning("Credenciales incorrectas")
            }

          })
      }else {
        this.toastr.warning("Introducir credenciales")
      }
    }
  */

    async login(): Promise<void> {
      if (this.loginForm.valid) {
        this.service.getUserByUsername(this.loginForm.value.username).subscribe(
          async res => {
            this.userdata = res;
            if (this.userdata.password === this.loginForm.value.password) {
              if (this.userdata.status === 'AccountStatus.ACTIVATED') {
                // Store user details in session storage
                sessionStorage.setItem('user_id', this.userdata.id);
                sessionStorage.setItem('username', this.userdata.username);
                sessionStorage.setItem('name', this.userdata.name);
                sessionStorage.setItem('lastName', this.userdata.last_name);
                sessionStorage.setItem('mail', this.userdata.mail);
                sessionStorage.setItem('dni', this.userdata.dni);
                sessionStorage.setItem('dateOfBirth', this.userdata.date_of_birth);
                sessionStorage.setItem('phone', this.userdata.phone);

                // Check if the user is a manager and store the result
                await this.checkIfManager();

                // Navigate to the profile page after successful login
                this.router.navigate(['/profile']);
              } else {
                this.toastr.warning("Usuario inactivo");
              }
            } else {
              this.toastr.warning("Credenciales incorrectas");
            }
          },
          error => {
            console.error("Error logging in:", error);
            this.toastr.error("Ocurrió un error al iniciar sesión.");
          }
        );
      } else {
        this.toastr.warning("Introducir credenciales");
      }
    }

    async checkIfManager(): Promise<void> {
      try {
        const data = await this.userService.checkIfManager(sessionStorage.getItem('username') || '').toPromise();
        const isManager = data.is_manager;
        sessionStorage.setItem('isManager', JSON.stringify(isManager)); // Store as a string
      } catch (error) {
        console.error("Error checking if manager:", error);
        this.toastr.error("Ocurrió un error al verificar el rol de usuario.");
      }
    }


    remember(checked: boolean): void{
      this.rememberControl = checked;
    }

}

