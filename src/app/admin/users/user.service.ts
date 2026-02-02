import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// Interface principale
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  address: string;
  role : 'admin' | 'user';
}

// Interface utilisée pour le formulaire (sans id)
export interface UserPayload {
  name: string;
  username: string;
  email: string;
  phone: string;
  address: string;
  password: string;      // 🔥
  role: 'user' | 'admin';// 🔥
}




@Injectable({
  providedIn: 'root'
})
export class UserService {
 private apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

 getUsers(): Observable<User[]> {
  return this.http.get<User[]>(this.apiUrl);
 }

  /** Récupère un utilisateur par son id */
  getUser(id: number): Observable<User> {
   return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  /** Ajoute un utilisateur — les autres champs sont préremplis */
  addUser(user: UserPayload): Observable<User> {
    return this.http.post<User>(this.apiUrl,user);
  }

  updateUser(id: number, payload: UserPayload): Observable<User> {
  return this.http.patch<User>(`${this.apiUrl}/${id}`, payload);
}

  /** Supprime un utilisateur */
  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
