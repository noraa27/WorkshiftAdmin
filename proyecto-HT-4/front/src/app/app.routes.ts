import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ListUsersComponent } from './list-users/list-users.component';
import { AddUserComponent } from './add-user/add-user.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { EditProfileComponent } from './edit-profile/edit-profile.component';
import { LoginComponent } from './login/login.component';
import { AddTeamComponent } from './add-team/add-team.component';
import { ListTeamsComponent } from './list-teams/list-teams.component';
import { EditTeamComponent } from './edit-team/edit-team.component';
import { AddWorkshiftComponent } from './add-workshift/add-workshift.component';
import { ListWorkshiftsComponent } from './list-workshifts/list-workshifts.component';
import { EditWorkshiftComponent } from './edit-workshift/edit-workshift.component';
import { ProfileComponent } from './profile/profile.component';
import { AuthGuard } from './auth.guard';
import { ListMembersComponent } from './list-members/list-members.component';
import { ListHolidayRequestsComponent } from './list-holiday-requests/list-holiday-requests.component'
import { AddHolidayRequestComponent } from './add-holiday-request/add-holiday-request.component'
import { ListWksChangeRequestsComponent } from './list-wks-change-requests/list-wks-change-requests.component';
import { AddWksChangeRequestComponent } from './add-wks-change-request/add-wks-change-request.component';
import { CalendarComponent } from './calendar/calendar.component';
import { AddWksUserComponent } from './add-wks-user/add-wks-user.component';
import { AddWksMemberComponent } from './add-wks-member/add-wks-member.component';
import { AddWksPeriodComponent } from './add-wks-period/add-wks-period.component';
import { AddWksAutoComponent } from './add-wks-auto/add-wks-auto.component';
import { ListTeamMembersComponent } from './list-team-members/list-team-members.component';
import { TeamCalendarComponent } from './team-calendar/team-calendar.component';


export const routes: Routes = [
    { path: '', component: ProfileComponent, canActivate:[AuthGuard] },
    { path: 'list-users', component: ListUsersComponent, canActivate: [AuthGuard]},
    { path: 'add-user', component: AddUserComponent },
    { path: 'edit-user/:id', component: EditUserComponent, canActivate: [AuthGuard] },
     { path: 'edit-profile/:id', component: EditProfileComponent, canActivate: [AuthGuard] },
    { path: 'login', component: LoginComponent },
    { path: 'add-team', component: AddTeamComponent, canActivate: [AuthGuard] },
    { path: 'list-teams', component: ListTeamsComponent, canActivate: [AuthGuard] },
    { path: 'edit-team/:id', component: EditTeamComponent, canActivate: [AuthGuard] },
    { path: 'add-workshift', component: AddWorkshiftComponent, canActivate: [AuthGuard] },
    { path: 'list-workshifts', component: ListWorkshiftsComponent, canActivate: [AuthGuard] },
    { path: 'edit-workshift/:id', component: EditWorkshiftComponent, canActivate: [AuthGuard] },
    { path: 'profile', component: ProfileComponent, canActivate:[AuthGuard]},
    { path: 'list-members/:id', component: ListMembersComponent, canActivate:[AuthGuard]},
    { path: 'list-holiday-requests', component: ListHolidayRequestsComponent, canActivate:[AuthGuard]},
    { path: 'add-holiday-request', component: AddHolidayRequestComponent, canActivate:[AuthGuard]},
    { path: 'list-wks-change-requests', component: ListWksChangeRequestsComponent, canActivate:[AuthGuard]},
    { path: 'add-wks-change-request', component: AddWksChangeRequestComponent, canActivate:[AuthGuard]},
    { path: 'calendar', component: CalendarComponent, canActivate:[AuthGuard]},
    { path: 'add-wks-user/:id', component: AddWksUserComponent, canActivate:[AuthGuard]},
    { path: 'add-wks-member/:id', component: AddWksMemberComponent, canActivate:[AuthGuard]},
    { path: 'add-wks-period/:id', component: AddWksPeriodComponent, canActivate:[AuthGuard]},
    { path: 'add-wks-auto/:id', component: AddWksAutoComponent, canActivate:[AuthGuard]},
    { path: 'list-team-members/:id', component: ListTeamMembersComponent, canActivate:[AuthGuard]},
    { path: 'team-calendar/:id', component: TeamCalendarComponent, canActivate:[AuthGuard]},

];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
    })

   export class AppRoutingModule {}
