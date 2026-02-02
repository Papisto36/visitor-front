import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GuestService, Guest, GuestPayload } from '../guest.service';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-manage-guests',
  templateUrl: './manage-guests.component.html',
  styleUrls: ['./manage-guests.component.css']
})
export class ManageGuestsComponent implements OnInit {

  guests: Guest[] = [];
  guestForm!: FormGroup;
  editingGuest: Guest | null = null;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private guestService: GuestService,
    public authService:AuthService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadGuests();
  }

  /** Initialisation du formulaire */
  initForm(): void {
    this.guestForm = this.fb.group({
      date: ['', Validators.required],
      heure: ['', Validators.required],
      meridien: ['AM', Validators.required],
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      cin: ['', Validators.required],
      telephone: [null],
      compagnie: ['', Validators.required],
      nomDuVisite: ['', Validators.required],
      prenomDuVisite: ['', Validators.required],
      raison: ['', Validators.required],
      notes: ['']
    });
  }

  /** Charger les invités */
  loadGuests(): void {
    this.isLoading = true;

    this.guestService.getGuests().subscribe({
      next: (data) => {
        this.guests = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur de chargement :', err);
        this.isLoading = false;
      }
    });
  }

  /** Soumission du formulaire */
  onSubmit(): void {
    if (this.guestForm.invalid) return;

    const payload: GuestPayload = {
      ...this.guestForm.value
    };

    if (this.editingGuest) {
      this.guestService.updateGuest(this.editingGuest.id, payload).subscribe(() => {
        alert('Invité modifié ✅');
        this.loadGuests();
        this.cancelEdit();
      });
    } else {
      this.guestService.addGuest(payload).subscribe((newGuest) => {
        alert('Invité ajouté ✅');
        this.guests.unshift(newGuest);
        this.guestForm.reset();
      });
    }
    console.log("Payload envoyé :", payload);
  }

  /** Suppression */
  deleteGuest(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cet invité ?')) {
      this.guestService.deleteGuest(id).subscribe(() => {
        this.guests = this.guests.filter(g => g.id !== id);
        alert('Invité supprimé ❌');
      });
    }
  }

  /** Edition */
  editGuest(guest: Guest){
    this.editingGuest = guest;

    this.guestForm.patchValue({
      date: guest.date,
      heure: guest.heure,
      meridien: guest.meridien,
      nom: guest.nom,
      prenom: guest.prenom,
      telephone: guest.telephone,
      compagnie: guest.compagnie,
      nomDuVisite: guest.nomDuVisite,
      prenomDuVisite: guest.prenomDuVisite,
      raison: guest.raison,
      notes: guest.notes,
      cin: guest.cin,
    });
  }

  /** Annuler */
  cancelEdit(): void {
    this.editingGuest = null;
    this.guestForm.reset();
  }
}
