import { Component, OnInit } from '@angular/core';
import { Agent } from '../agent.model';
import { AgentService } from '../agent.service';

@Component({
  selector: 'app-agents-list',
  templateUrl: './agents-list.component.html',
  styleUrl: './agents-list.component.css'
})
export class AgentsListComponent implements OnInit{

   agents: Agent[] = [];
  filteredAgents: Agent[] = [];

  isLoading = false;
  searchText: string = '';

  constructor(private agentService: AgentService) {}

  ngOnInit(): void {
    this.loadAgents();
  }

  loadAgents() {
    this.isLoading = true;
    this.agentService.getAgents().subscribe({
      next: (data) => {
        this.agents = data;
        this.filteredAgents = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }

  deleteAgent(id: number) {
    if (confirm('Voulez-vous vraiment supprimer cet agent ?')) {
      this.agentService.deleteAgent(id).subscribe(() => {
        this.loadAgents();
      });
    }
  }

  search() {
    const value = this.searchText.toLowerCase();

    this.filteredAgents = this.agents.filter(a =>
      a.nom.toLowerCase().includes(value) ||
      a.prenom.toLowerCase().includes(value) ||
      a.matricule.toLowerCase().includes(value) ||
      a.direction.toLowerCase().includes(value)
    );
  }

}
