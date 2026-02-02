import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminComponent } from './admin.component';
import { ContentComponent } from './content/content.component';
import { ManageUsersComponent } from './users/manage-users/manage-users.component';
import { UsersListComponent } from './users/users-list/users-list.component';
import { AdminRoutingModule } from './admin-routing.module';
import { SharedModule } from '../shared/shared.module'; // <-- important
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FilterUsersPipe } from './users/users-list/filter.pipe';
import { GuestsListComponent } from '../form-visitor/guests-list/guests-list.component';
import { AgentsListComponent } from './agents/agents-list/agents-list.component';
import { ManageAgentsComponent } from './agents/manage-agents/manage-agents.component';

@NgModule({
  declarations: [
    AdminComponent,
    ContentComponent,
    ManageUsersComponent,
    UsersListComponent,
    FilterUsersPipe,
    AgentsListComponent,
    ManageAgentsComponent,
    
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    RouterModule,
    FormsModule  // <-- rend app-navbar et app-sidebar connus ici
  ]
})
export class AdminModule {}
