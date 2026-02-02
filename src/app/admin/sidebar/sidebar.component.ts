import { Component, Input } from '@angular/core';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {

  @Input() isOpen = true;

  userMenuOpen = false;
  guestMenuOpen = false;
  agentMenuOpen = false;

  constructor(public authService:AuthService){}

  toggleUserMenu(){
    this.userMenuOpen = !this.userMenuOpen;
  }

  toggleGuestMenu(){
    this.guestMenuOpen = !this.guestMenuOpen;
  }

  toggleAgentMenu(){
    this.agentMenuOpen = !this.agentMenuOpen;
  }

}
