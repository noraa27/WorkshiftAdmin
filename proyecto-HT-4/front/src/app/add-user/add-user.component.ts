import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../material.module';
import { CommonModule } from '@angular/common';
import { AsyncSubject, BehaviorSubject, Observable, Subject } from 'rxjs';
import { UsersService } from '../services/users.service';
import { MatDatepickerModule } from '@angular/material/datepicker'; 
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-add-user',
  standalone:true,
  imports: [MaterialModule, HttpClientModule, CommonModule, MatDatepickerModule, MatFormFieldModule, MatInputModule],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.css',
  providers: [UsersService, provideNativeDateAdapter()]
})
export class AddUserComponent{
  angForm : FormGroup;
  checkSubject: AsyncSubject<any> = new AsyncSubject();

  // checkSubject: Subject<any> = new Subject<any>();

  constructor(
    private fb: FormBuilder,
    private route: Router,
    private userService:  UsersService,
    private toastr: ToastrService
  ){
    this.angForm = this.fb.group({

      name: this.fb.control('', Validators.required),
      lastName: this.fb.control('', Validators.required),
      username: this.fb.control('',Validators.compose([Validators.required/*, this.checkUsername*/])),
      mail: this.fb.control('', Validators.compose([Validators.required, Validators.email])),
      password: this.fb.control('', Validators.required),
      dni: this.fb.control('', Validators.compose([Validators.required, Validators.pattern('^[1-9][0-9]{7}[A-Z]$'), /*this.checkDNI*/])),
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

  // checkUsername = (control: FormControl):  { [key: string]: any } | null => {
  //   let aux:any;
  //   // this.checkSubject.subscribe({
  //     // next: data => {
  //       this.userService.checkIfUsernameAvailable(control.value).subscribe(data => {
  //           aux = data;
  //           // if(!data){
  //           //   return null
  //           // }
  //         console.log("Data " + data)
  //         if(!data){
  //           return { 'checkUsername': false };
  //         }
  //         return { 'checkUsername': false };
  //       })
      // }
      // ,complete: () => {
      // }
    // })
    // this.checkSubject.next(this.userService.checkIfUsernameAvailable(control.value).subscribe(data => {this.checkSubject.next(data)}));
    // this.checkSubject.complete(); 
    // if(this.checkSubject.observed){
    //   return  { 'checkUsername': true };
    // }
  //   console.log("out " + aux)
  //   return { 'checkUsername': true };
  // }
    // console.log("fuera " + aux)
    
  //   // this.userService.checkIfUsernameAvailable(control.value).subscribe(data => {
  //   //   this.checkSubject.next(data)
  //   //   this.checkSubject = data;
  //   //   console.log(data)
  //   // });
  //   // console.log("fuera " + this.checkSubject.asObservable)
    
  //   return null;
  // }

//   checkUsername = (control: FormControl):  { [key: string]: any } | null => {
//     let res: any = null;
//     this.userService.checkIfUsernameAvailable(control.value).subscribe(data => {
//         this.checkSubject=(data);
//         console.log(data);
//     });
//     console.log("fuera " + this.checkSubject.getValue() );
//     // if(this.checkSubject){
//     //     return { 'checkUsername': true };
//     // }
//     return res;
// }

// check:any;
// checkUsername = (control: FormControl):  { [key: string]: any } | null => {
//       this.userService.checkIfUsernameAvailable(control.value).subscribe(data => {
//           this.check = data;
//           console.log("dentro "+data);
//       });
//       console.log("fuera "+ this.check)

//       if(this.check){
//         console.log("available")
//         return {'available': true}
//       }else{
//         return null;
//       }
//   }


  // check_dni: any=false;
  // checkDNI = (control: FormControl): { [key: string]: any } | null => {
  //   let res;
  //   this.userService.checkIfDNIAvailable(control.value).subscribe( data => {
  //     this.check_dni = data;
  //    });
  //   setTimeout(()=>{
  //     if (this.check_dni) {      
  //       console.log("available")
  //       return { 'checkDNI': true };
  //     } else {
  //       console.log("not available")
  //       return null;
  //     }
  //   }, 1000)
  // }

  // check_dni: any;
  // checkDNI = (control: FormControl): Observable<{ [key: string]: any } | null> => {
  //   return new Observable((observer) => {
  //     this.userService.checkIfDNIAvailable(control.value).subscribe(data => {
  //       this.check_dni = data;
  //       console.log(data)
  //       setTimeout(() => {
  //         if (this.check_dni) {      
  //           console.log("available");
  //           observer.next({ 'checkDNI': true }); // Emitting the result
  //         } else {
  //           console.log("not available");
  //           observer.next(null); // Emitting the result
  //         }
  //         observer.complete(); // Completing the observable
  //       }, 10);
  //     });
  //   });
  // }
  

}
