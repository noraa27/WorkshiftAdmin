import { Component, NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ListUsersComponent } from './list-users/list-users.component';
import { AddUserComponent } from './add-user/add-user.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { LoginComponent } from './login/login.component';
import { AddTeamComponent } from './add-team/add-team.component';
import { ListTeamsComponent } from './list-teams/list-teams.component';
import { EditTeamComponent } from './edit-team/edit-team.component';
import { AddWorkshiftComponent } from './add-workshift/add-workshift.component';
import { ListWorkshiftsComponent } from './list-workshifts/list-workshifts.component';
import { EditWorkshiftComponent } from './edit-workshift/edit-workshift.component';
import { ProfileComponent } from './profile/profile.component';
import { authGuard } from './guard/auth.guard';

export const routes: Routes = [
    { path: 'list-users', component: ListUsersComponent },
    { path: 'add-user', component: AddUserComponent },
    { path: 'edit-user/:id', component: EditUserComponent },
    { path: 'login', component: LoginComponent },
    { path: 'add-team', component: AddTeamComponent },
    { path: 'list-teams', component: ListTeamsComponent },
    { path: 'edit-team/:id', component: EditTeamComponent },
    { path: 'add-workshift', component: AddWorkshiftComponent },
    { path: 'list-workshifts', component: ListWorkshiftsComponent },
    { path: 'edit-workshift/:id', component: EditWorkshiftComponent },
    { path: 'profile', component: ProfileComponent},
    
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
    })

   export class AppRoutingModule {}   