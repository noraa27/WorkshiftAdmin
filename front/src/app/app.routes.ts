import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ListUsersComponent } from './list-users/list-users.component';
import { AddUserComponent } from './add-user/add-user.component';

export const routes: Routes = [
    { path: 'list-users', component: ListUsersComponent},
    { path: 'add-user', component: AddUserComponent},
    
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
    })

   export class AppRoutingModule {}   