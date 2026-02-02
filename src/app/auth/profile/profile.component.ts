import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
})
export class ProfileComponent implements OnInit {
  user: any;

  passwordForm = this.fb.group({
    oldPassword: ['', Validators.required],
    newPassword: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(private auth: AuthService, private fb: FormBuilder) {}

  ngOnInit(): void {
    // ✅ récupéré localement
    this.user = this.auth.getUser();
  }

  changePassword(): void {
    if (this.passwordForm.invalid) return;

    this.auth.changePassword({
      oldPassword: this.passwordForm.value.oldPassword!,
      newPassword: this.passwordForm.value.newPassword!,
    }).subscribe({
      next: () => {
        alert('Mot de passe modifié ✅');
        this.passwordForm.reset();
      },
      error: () => alert('Erreur mot de passe ❌'),
    });
  }
}
