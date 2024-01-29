import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule, routes } from './app.routes'
import { AppComponent } from './app.component'
import { ListUsersComponent } from './list-users/list-users.component';
import { AddUserComponent } from './add-user/add-user.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { UsersService } from '../services/users.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EditUserComponent } from './edit-user/edit-user.component';
import { Component } from '@angular/core';
import { ToastrModule } from 'ngx-toastr';
import { MaterialModule } from './material.module';
import { AuthService } from '../services/auth.service';

@NgModule({
    declarations: [
        AppComponent,
        AddUserComponent,
        ListUsersComponent,
        EditUserComponent
    ],
    imports: [ 
        RouterModule.forRoot(routes),
        BrowserModule,
        AppRoutingModule,
        FormsModule,
        ReactiveFormsModule,
        HttpClientModule,
        CommonModule,    
        Component,
        MaterialModule,
        ToastrModule
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    providers: [UsersService, AuthService],
    bootstrap: [AppComponent]
    })

   export class AppModule { } 