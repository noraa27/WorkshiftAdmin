import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { Injector, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { skip, takeUntil } from 'rxjs/operators';
import { MatDialog } from '@angular/material/dialog';
import { Subject } from 'rxjs';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LoginComponent implements OnInit, OnDestroy {
    /**
   * Login form
   */
    public loginForm: FormGroup;

    // user!: SocialUser;
    loggedIn!: boolean;
  
    /**
     * Indicator that the component is destroyed
     * @private
     */
    private destroyed = new Subject();
  
    // translateService: TranslateService | undefined;
  
    constructor(
      // private authService: AuthService,
      private route: ActivatedRoute,
      private inj: Injector,
      private matDialog: MatDialog
    ) {
      this.loginForm = new FormGroup({
        email: new FormControl('', Validators.required),
        password: new FormControl('', Validators.required),
        remember: new FormControl(true, Validators.required)
      });
    }
  
    ngOnInit(): void {
      // Subscription for when the login with Google button has been clicked
      // this.socialAuthService.authState.subscribe((user: SocialUser) => {
      //   this.user = user;
      //   this.loggedIn = user != null;
      //   if (this.loggedIn) {
      //     this.loginGoogle();
      //   }
      // });
      // this.translateService = this.inj.get(TranslateService);
      // this.route.queryParams.subscribe((params) => {
      //   if (params['reset']) {
      //     this.snackBarService.present(
      //       this.translateService?.instant('LoginComponent.Password-updated'),
      //       SnackbarStatus.Success
      //     );
      //   } else if (params['activated']) {
      //     this.snackBarService.present(
      //       this.translateService?.instant('LoginComponent.Account-activated'),
      //       SnackbarStatus.Success
      //     );
      //   }
      // });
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
        // this.loading.start();
        this.loginForm.disable();
        // this.authService
        //   .login(this.loginForm.value)
        //   .pipe(skip(1), takeUntil(this.destroyed))
        //   .subscribe((loginOk: any) => {
        //     this.authService.successLoginInfoAndRedirect(loginOk);
        //   })
          // .add((): void => {
          //   this.loading.stop();
          //   this.loginForm.enable();
          // });
      } else {
        // this.snackBarService.present(
        //   this.translateService?.instant('AuthService.Incorrect-email-password'),
        // );
        console.log("BAD request");
      }
    }
  
    /**
     * Login with Google method
     *
     * This manages the login with the Google provider and also makes the backend call to generate the authentication
     * cookie
     */
    // loginGoogle(): void {
    //   // Login data interface
    //   const loginData: GoogleCredentialsInterface = {
    //     token: this.user.idToken,
    //     email: this.user.email,
    //     name: this.user.name
    //   };
  
    //   // Login With Google call to the backend, including the set of the cookie and redirect to the default route
    //   this.authService
    //     .loginWithGoogle(loginData)
    //     .pipe(skip(1), takeUntil(this.destroyed))
    //     .subscribe((loginOk: any) => {
    //       this.authService.successLoginInfoAndRedirect(loginOk);
    //     })
    //     .add((): void => {
    //       this.loading.stop();
    //       this.loginForm.enable();
    //     });
    // }
  

}


