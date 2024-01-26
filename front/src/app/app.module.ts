import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule, routes } from './app.routes'
import { AppComponent } from './app.component'
import { ListUsersComponent } from './list-users/list-users.component';
import { AddUserComponent } from './add-user/add-user.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { UsersService } from '../services/users.service';
import {CommonModule} from '@angular/common';
import { RouterModule } from '@angular/router';
import { EditUserComponent } from './edit-user/edit-user.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import {Component} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatMenuModule} from '@angular/material/menu';
import { ToastrModule } from 'ngx-toastr';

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
        MatIconModule,
        MatButtonModule,
        MatToolbarModule,
        MatMenuModule,
        ToastrModule
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    providers: [HttpClientModule, HttpClient, UsersService],
    bootstrap: [AppComponent]
    })

   export class AppModule { } 