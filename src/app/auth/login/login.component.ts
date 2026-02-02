import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  error = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  form = this.fb.group({
    login: ['', Validators.required],
    password: ['', Validators.required],
  });

  login(): void {
    if (this.form.invalid) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    const login = this.form.get('login')?.value!;
    const password = this.form.get('password')?.value!;

    this.authService.login(login, password).subscribe({
      next: (res) => {
        console.log('✅ Login OK', res);

        // 🔐 Redirection selon rôle
        if (res.user.role === 'admin' || res.user.role === 'user') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/guests']);
        }
      },
      error: () => {
        this.error = 'Login ou mot de passe incorrect ❌';
      },
    });
  }
}
