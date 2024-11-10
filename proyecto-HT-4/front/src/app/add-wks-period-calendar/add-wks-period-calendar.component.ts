import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import { Workshift } from '../models/workshift';
import { WorkshiftService } from '../services/workshift.service';
import { UsersService } from '../services/users.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';  // Importar ReactiveFormsModule
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { AddWksPeriodComponent } from '../add-wks-period/add-wks-period.component';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-add-wks-period-calendar',
    standalone: true,
    imports: [CommonModule,
              ReactiveFormsModule,
              MatFormFieldModule,
              MatSelectModule,
              MatInputModule,
              MatDatepickerModule,
              HttpClientModule],  // Aquí importamos CommonModule
    providers: [WorkshiftService, UsersService],
    templateUrl: './add-wks-period-calendar.component.html',
    styleUrls: ['./add-wks-period-calendar.component.css']
})
export class AddWksPeriodCalendarComponent implements OnInit {
  angForm: FormGroup;
  workshifts$: Observable<Workshift[]>;
  userName: string = '';
  selectedValue: any;

  constructor(
    private fb: FormBuilder,
    private toastr: ToastrService,
    private wksService: WorkshiftService,
    private userService: UsersService,
    public dialogRef: MatDialogRef<AddWksPeriodCalendarComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { start: Date; end: Date }
  ) {
    this.angForm = this.fb.group({
      workshift: ['', Validators.required],
    });
  }

  async ngOnInit(): Promise<void> {
    this.workshifts$ = this.wksService.listWorkshifts();
    await this.loadUser();
  }

  async loadUser() {
    let userData = await this.userService.getUserbyId(Number(sessionStorage.getItem('id'))).toPromise();
    this.userName = `${userData.name} ${userData.lastName}`;
  }

  postData() {
    const { workshift } = this.angForm.value;

    // Llama al servicio para añadir el turno en el período
    this.wksService.addWorkshiftToUserForPeriod(
      workshift,
      Number(sessionStorage.getItem('id')),
      this.data.start,
      this.data.end
    ).subscribe(
      response => {
        this.toastr.success('Turno añadido correctamente');
        this.dialogRef.close(true); // Cierra el modal y actualiza el calendario
      },
      error => {
        this.toastr.error('Error al añadir turno. Pruebe otro rango.');
        console.error('Error adding workshift:', error);
      }
    );
  }

 onSelect(event: any): void {
    console.log('Opción seleccionada:', event);
  }
}

