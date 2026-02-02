import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { User } from '../admin/users/user.service';

interface LoginResponse {
  access_token: string;
  user: User;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/auth';
  private readonly tokenKey = 'access_token';
  private readonly userKey = 'user';

  constructor(private http: HttpClient) {}

  // 🔐 LOGIN
  login(login: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.apiUrl}/login`, { login, password })
      .pipe(
        tap((res) => {
          this.saveAuthData(res.access_token, res.user);
        })
      );
  }

  // 💾 Sauvegarde centralisée
  private saveAuthData(token: string, user: User): void {
    localStorage.setItem(this.tokenKey, token);
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }

  // 🚪 LOGOUT
  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }

  // 🔍 TOKEN
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // ✅ CONNECTÉ ?
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // 👤 USER
  getUser(): User | null {
    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }

  // 🎭 ROLE
  getRole(): 'admin' | 'user' | null {
    return this.getUser()?.role || null;
  }

  // 🛂 AUTORISATION PAR RÔLE
  hasRole(roles: string[]): boolean {
    const role = this.getRole();
    return role ? roles.includes(role) : false;
  }

  isAdmin() {
  return this.getRole() === 'admin';
}

getProfile() {
  return this.http.get<User>('http://localhost:3000/users/me');
}

changePassword(data: { oldPassword: string; newPassword: string }) {
  const token = this.getToken();

  return this.http.patch(
    'http://localhost:3000/users/change-password',
    data,
    {
      headers: {
        Authorization: token ? `Bearer ${token}` : '',
      },
    }
  );
}


}
