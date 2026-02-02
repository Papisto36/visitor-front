import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../admin/navbar/navbar.component';
import { SidebarComponent } from '../admin/sidebar/sidebar.component';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
      NavbarComponent,
      SidebarComponent
  ],
  imports: [
    CommonModule,
    RouterModule

  ],
  exports: [
    NavbarComponent,
    SidebarComponent
  ]
})
export class SharedModule {}
