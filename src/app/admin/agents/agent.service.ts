import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Agent } from './agent.model';

@Injectable({
  providedIn: 'root'
})
export class AgentService {

  private apiUrl = 'http://localhost:3000/agents';

  constructor(private http:HttpClient) { }

  getAgents(): Observable<Agent[]> {
      return this.http.get<Agent[]>(this.apiUrl);
  }

  addAgent(agent : Agent) : Observable<Agent> {
    return this.http.post<Agent>(this.apiUrl,agent);
  }

  updateAgent(id:number, data:Partial<Agent>) : Observable<Agent>{
    return this.http.patch<Agent>(`${this.apiUrl}/${id}`,data);
  }

   deleteAgent(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getOne(id: number): Observable<Agent> {
    return this.http.get<Agent>(`${this.apiUrl}/${id}`);
  }

  getByMatricule(matricule: number) {
  return this.http.get<any>(
    `${this.apiUrl}/by-matricule/${matricule}`
  );
}


}
