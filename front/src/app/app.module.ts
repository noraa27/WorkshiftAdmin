import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app.routes'
import { AppComponent } from './app.component'
import { ListUsersComponent } from './list-users/list-users.component';
import { AddUserComponent } from './add-user/add-user.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { UsersService } from './users.service';
import {CommonModule} from '@angular/common';

@NgModule({
    declarations: [
        AppComponent,
        AddUserComponent,
        ListUsersComponent
    ],
    imports: [ 
        BrowserModule,
        AppRoutingModule,
        FormsModule,
        ReactiveFormsModule,
        HttpClientModule,
        CommonModule
    ],
    providers: [HttpClientModule, HttpClient, UsersService],
    bootstrap: [AppComponent]
    })

   export class AppModule { }