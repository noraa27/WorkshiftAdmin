import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { Injector, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Subject } from 'rxjs';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {MatCheckboxModule} from '@angular/material/checkbox';

import { AuthService } from '../../services/auth.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [ReactiveFormsModule, FormsModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, HttpClientModule, MatCheckboxModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers:[AuthService]
})
export class LoginComponent implements OnInit, OnDestroy{
    /**
   * Login form
   */
    public loginForm: FormGroup;

    loggedIn!: boolean;
    /**
    * User data
    */
    userdata:any;
    /**
    * Remember control
    */
    rememberControl:boolean = false;

  
    /**
     * Indicator that the component is destroyed
     * @private
     */
    private destroyed = new Subject();
  
    // translateService: TranslateService | undefined;
  
    constructor(
      private authService: AuthService,
      private route: ActivatedRoute,
      private inj: Injector,
      private matDialog: MatDialog, 
      private fb: FormBuilder,
      // private toastr: ToastrService,
      private router: Router
    ) {
      this.loginForm = this.fb.group({
        username: new FormControl('', Validators.required),
        password: new FormControl('', Validators.required)
      });
    }

    ngOnInit(): void {
    }
  
    ngOnDestroy(): void {
      this.destroyed.next(null);
      this.destroyed.complete();
    }
  
    /**
     * Method used by user in order to be signed up in the platform
     */
    login(): void {
      // this.translateService = this.inj.get(TranslateService);
      if (this.loginForm.valid) {
        this.authService.getUserByUsername(this.loginForm.value.username).subscribe(
          res => {
            this.userdata = res;
            if(this.userdata.password === this.loginForm.value.password && this.userdata.status === 'AccountStatus.ACTIVATED'){
               sessionStorage.setItem('username', this.userdata.name)
               this.router.navigate(['/profile'])
            }else{
              console.log("Wrong credentials")
            }
          })
      } else {
        // this.snackBarService.present(
        //   this.translateService?.instant('AuthService.Incorrect-email-password'),
        // );
        // this.toastr.warning("Please enter valid data")
      }
    }

    remember(checked: boolean): void{
      this.rememberControl = checked;
    }  

}


