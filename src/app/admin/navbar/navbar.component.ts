import { Component, EventEmitter, Output } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  @Output() toggleSidebar = new EventEmitter<void>();


  constructor(private authService:AuthService,private router:Router){}

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }


  logout() {
  this.authService.logout();
  this.router.navigate(['/login']);
}


}
