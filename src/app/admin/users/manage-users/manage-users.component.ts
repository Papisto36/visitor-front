import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService, User, UserPayload } from '../user.service';

@Component({
  selector: 'app-manage-users',
  templateUrl: './manage-users.component.html',
  styleUrls: ['./manage-users.component.css']
})
export class ManageUsersComponent implements OnInit {

  users: User[] = [];
  userForm!: FormGroup;
  editingUser: User | null = null;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadUsers();
  }

  /** Initialisation du formulaire */
  initForm(): void {
  this.userForm = this.fb.group({
    name: ['', Validators.required],
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    address: ['', Validators.required],
    password: ['', Validators.required],          // 🔥 mot de passe
    role: ['user', Validators.required]           // 🔥 rôle par défaut "user"
  });
}


  /** Charger les utilisateurs */
  loadUsers(): void {
    this.isLoading = true;

    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur de chargement :', err);
        this.isLoading = false;
      }
    });
  }

  /** Formulaire soumis */
  onSubmit(): void {
  if (this.userForm.invalid) return;

  const payload: UserPayload = {
    name: this.userForm.value.name,
    username: this.userForm.value.username,
    email: this.userForm.value.email,
    phone: this.userForm.value.phone,
    address: this.userForm.value.address,
    password: this.userForm.value.password,   // 🔥 envoyer le mdp
    role: this.userForm.value.role            // 🔥 envoyer le rôle
  };

  if (this.editingUser) {
    this.userService.updateUser(this.editingUser.id, payload).subscribe(() => {
      alert('Utilisateur modifié ✅');
      this.loadUsers();
      this.cancelEdit();
    });
  } else {
    this.userService.addUser(payload).subscribe((newUser) => {
      alert('Utilisateur ajouté ✅');
      this.users.unshift(newUser);
      this.userForm.reset();
    });
  }
}



  /** Supprimer un utilisateur */
  deleteUser(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
      this.userService.deleteUser(id).subscribe(() => {
        this.users = this.users.filter(u => u.id !== id);
        alert('Utilisateur supprimé ❌');
      });
    }
  }

  /** Mise en mode édition */
  editUser(user: User): void {
  this.editingUser = user;

  this.userForm.patchValue({
    name: user.name,
    username: user.username,
    email: user.email,
    phone: user.phone,
    address: user.address,
    role: user.role || 'user',       // 🔥 rôle existant
    password: ''                     // 🔥 vide par défaut pour la modification
  });
}


  /** Annuler édition */
  cancelEdit(): void {
    this.editingUser = null;
    this.userForm.reset();
  }
}
