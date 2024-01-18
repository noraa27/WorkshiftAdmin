import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule, routes } from './app.routes'
import { AppComponent } from './app.component'
import { ListUsersComponent } from './list-users/list-users.component';
import { AddUserComponent } from './add-user/add-user.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { UsersService } from './users.service';
import {CommonModule} from '@angular/common';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { EditUserComponent } from './edit-user/edit-user.component';


@NgModule({
    declarations: [
        AppComponent,
        AddUserComponent,
        ListUsersComponent,
        EditUserComponent
    ],
    imports: [ 
        BrowserModule,
        AppRoutingModule,
        FormsModule,
        ReactiveFormsModule,
        HttpClientModule,
        CommonModule,
        RouterModule.forRoot(routes),
        RouterOutlet,
        RouterLink
    ],
    providers: [HttpClientModule, HttpClient, UsersService],
    bootstrap: [AppComponent]
    })

   export class AppModule { } 