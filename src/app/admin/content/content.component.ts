import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-content',
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css']
})
export class ContentComponent {
  showWelcome = false;

  constructor(private router: Router) {
    // On écoute les changements d'URL
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        // Affiche le message seulement sur /admin ou /admin/
        this.showWelcome =
          event.urlAfterRedirects === '/admin' || event.urlAfterRedirects === '/admin/';
      });
  }
}

