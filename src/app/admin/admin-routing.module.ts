import { NgModule, Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { ContentComponent } from './content/content.component';
import { ManageUsersComponent } from './users/manage-users/manage-users.component';
import { UsersListComponent } from './users/users-list/users-list.component';
import { GuestsListComponent } from '../form-visitor/guests-list/guests-list.component';
import { ManageGuestsComponent } from '../form-visitor/manage-guests/manage-guests.component';
import { ManageAgentsComponent } from './agents/manage-agents/manage-agents.component';
import { AgentsListComponent } from './agents/agents-list/agents-list.component';
import { AuthGuard } from '../guards/auth.guard';
import { RoleGuard } from '../guards/role.guard';
import { ProfileComponent } from '../auth/profile/profile.component';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [

      // 🏠 Accueil admin (admin + user)
      {
        path: '',
        component: ContentComponent,
      },
      {
        path: 'profile',
        component: ProfileComponent,
        canActivate: [AuthGuard],
      },

      // 🔐 ADMIN SEULEMENT
      {
        path: 'users/manage',
        component: ManageUsersComponent,
        canActivate: [RoleGuard],
        data: { roles: ['admin'] },
      },
      {
        path: 'users/list',
        component: UsersListComponent,
        canActivate: [RoleGuard],
        data: { roles: ['admin'] },
      },

      // 👥 ACCESSIBLE ADMIN + USER
      { path: 'guests/manage', component: ManageGuestsComponent },
      { path: 'guests/list', component: GuestsListComponent },

      { path: 'agents/manage', component: ManageAgentsComponent },
      { path: 'agents/list', component: AgentsListComponent },
    ],
  },
];




@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
