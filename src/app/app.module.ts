import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormVisitorComponent } from './form-visitor/form-visitor.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdminComponent } from './admin/admin.component';
import { NavbarComponent } from './admin/navbar/navbar.component';
import { SidebarComponent } from './admin/sidebar/sidebar.component';
import { ContentComponent } from './admin/content/content.component';
import { ManageUsersComponent } from './admin/users/manage-users/manage-users.component';
import { UsersListComponent } from './admin/users/users-list/users-list.component';
import { AdminRoutingModule } from './admin/admin-routing.module';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AdminModule } from './admin/admin.module';
import { RouterModule } from '@angular/router';
import { GuestsListComponent } from './form-visitor/guests-list/guests-list.component';
import { ManageGuestsComponent } from './form-visitor/manage-guests/manage-guests.component';
import { LoginComponent } from './auth/login/login.component';
import { JwtInterceptor } from './auth/interceptors/jwt.interceptor';

@NgModule({
  declarations: [
    AppComponent,
      FormVisitorComponent,
      GuestsListComponent,
      ManageGuestsComponent,


   ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    AdminModule,
    HttpClientModule,
    ReactiveFormsModule


  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true,
    },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
