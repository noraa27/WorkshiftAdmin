import { ListTeamsComponent } from './list-teams/list-teams.component';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule, routes } from './app.routes'
import { AppComponent } from './app.component'
import { ListUsersComponent } from './list-users/list-users.component';
import { AddUserComponent } from './add-user/add-user.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EditUserComponent } from './edit-user/edit-user.component';
import { Component } from '@angular/core';
import { ToastrModule } from 'ngx-toastr';
import { MaterialModule } from './material.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LoginComponent } from './login/login.component';
import { AddTeamComponent } from './add-team/add-team.component';
import { EditTeamComponent } from './edit-team/edit-team.component';
import { AddWorkshiftComponent } from './add-workshift/add-workshift.component';
import { ListWorkshiftsComponent } from './list-workshifts/list-workshifts.component';
import { EditWorkshiftComponent } from './edit-workshift/edit-workshift.component';
import { ProfileComponent } from './profile/profile.component';
import { HttpClientModule } from '@angular/common/http'; // Import HttpClientModule
import { MatSelectModule } from '@angular/material/select';
import { ListMembersComponent } from './list-members/list-members.component';
import { DataService } from './services/data.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CalendarModule , DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { DatePipe } from '@angular/common';
import { CalendarComponent } from './calendar/calendar.component';
import { CalendarModule } from 'primeng/calendar';
import { FullCalendarModule } from '@fullcalendar/angular';


@NgModule({
    declarations: [
        AppComponent,
        AddUserComponent,
        ListUsersComponent,
        EditUserComponent,
        AddTeamComponent,
        ListTeamsComponent,
        EditTeamComponent,
        AddWorkshiftComponent,
        ListWorkshiftsComponent,
        EditWorkshiftComponent,
        LoginComponent,
        ProfileComponent,
        ListMembersComponent,
        CalendarComponent,
    ],
    imports: [
        RouterModule.forRoot(routes),
        HttpClientModule,
        BrowserModule,
        AppRoutingModule,
        FormsModule,
        ReactiveFormsModule,
        HttpClient,
        CommonModule,
        Component,
        MaterialModule,
        MatSelectModule,
        ToastrModule.forRoot(), // ToastrModule added
        BrowserAnimationsModule,
        BrowserModule,
        CalendarModule.forRoot({
              provide: DateAdapter,
              useFactory: adapterFactory,
            }),
        FullCalendarModule,
        CalendarModule
        ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    providers:[DataService],
    bootstrap: [AppComponent]
    })

   export class AppModule { }
