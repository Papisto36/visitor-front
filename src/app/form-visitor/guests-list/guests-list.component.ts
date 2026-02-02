import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Guest, GuestService } from '../guest.service';

@Component({
  selector: 'app-guests-list',
  templateUrl: './guests-list.component.html',
  styleUrl: './guests-list.component.css'
})
export class GuestsListComponent implements OnInit{

   guests: Guest[] = [];
    loading = true;
    error: string | null = null;

    searchTerm: string = '';
    currentPage: number = 1;
    itemsPerPage: number = 5;
     selectedGuest: Guest | null = null;
      @Output() edit = new EventEmitter<Guest>();

    constructor(private GuestService: GuestService) {}

    ngOnInit(): void {

      this.GuestService.getGuests().subscribe({
        next: (data) => {
          this.guests = data;
          this.loading = false;
        },
        error: () => {
          this.error = 'Erreur de chargement des utilisateurs';
          this.loading = false;
        }
      });
    }

    // 🔎 Filtrage dynamique
    get filteredGuests(): Guest[] {
      const term = this.searchTerm.toLowerCase();

      return this.guests.filter(guest =>
        guest.nom.toLowerCase().includes(term) ||
        guest.prenom.toLowerCase().includes(term) ||
        guest.prenomDuVisite.toLowerCase().includes(term)
      );
    }

    // 📄 Nombre total de pages
    get totalPages(): number {
      return Math.ceil(this.filteredGuests.length / this.itemsPerPage);
    }

    // 📌 Pagination propre
    get paginatedGuests(): Guest[] {
      const startIndex = (this.currentPage - 1) * this.itemsPerPage;
      return this.filteredGuests.slice(startIndex, startIndex + this.itemsPerPage);
    }

    goToPage(page: number) {
      this.currentPage = page;
    }

    


}
