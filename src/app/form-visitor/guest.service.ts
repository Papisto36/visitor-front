import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../admin/users/user.service';

export interface Guest{
  id : number;
  date : string;
  heure : string,
  meridien : 'AM'| 'PM',
  nom : string;
  prenom : string;
  cin : string;
  telephone : number | null;
  compagnie : string,
  nomDuVisite : string,
  prenomDuVisite : string ,
  raison : string,
  notes : string;
}

export interface GuestPayload{
  id : number;
  date : string;
  heure : string,
  meridien : 'AM'| 'PM',
  nom : string;
  prenom : string;
  cin : string;
  telephone : number | null;
  compagnie : string,
  nomDuVisite : string,
  prenomDuVisite : string ,
  raison : string,
  notes : string;
}

@Injectable({
  providedIn: 'root'
})
export class GuestService {

  private apiUrl = 'http://localhost:3000/guests';

  constructor(private http:HttpClient) { }

  getGuests(): Observable<Guest[]>{
    return this.http.get<Guest[]>(this.apiUrl);
  }

  getGuest(id : number):Observable<User>{
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  addGuest(guest : Partial<Guest>):Observable<Guest>{
    return this.http.post<Guest>(this.apiUrl,guest);
  }

  updateGuest(id:number,playload: GuestPayload):Observable<Guest> {
    return this.http.patch<Guest>(`${this.apiUrl}/${id}`,playload);
  }

  deleteGuest(id:number):Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
