import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AgentService } from '../agent.service';
import { Agent } from '../agent.model';
import { AuthService } from '../../../auth/auth.service';

@Component({
  selector: 'app-manage-agents',
  templateUrl: './manage-agents.component.html',
  styleUrls: ['./manage-agents.component.css']
})
export class ManageAgentsComponent implements OnInit {

  agentForm!: FormGroup;
  agents: Agent[] = [];
  isLoading = false;
  editingAgent: Agent | null = null;
  isAdmin = false;

  prefillForm(agent: any) {
  this.agentForm.patchValue({
    nom: agent.nom,
    prenom: agent.prenom,
    direction: agent.direction,
    
  });

  // 🔐 horaires seulement si admin
  if (this.isAdmin) {
    this.agentForm.patchValue({
      heureArrivee: agent.heureArrivee,
      heureDepart: agent.heureDepart,
    });
  }
}


  constructor(
    private fb: FormBuilder,
    private agentService: AgentService,
    public authService:AuthService
  ) {}

  ngOnInit(): void {
  // 🔐 Rôle
  this.isAdmin = this.authService.getRole() === 'admin';

  // 🧾 Formulaire
  this.initForm();

  // 🔒 Champs non modifiables pour les users


  // 📋 Chargement initial
  this.loadAgents();

  // 🧠 Préremplissage automatique par matricule
  this.agentForm
    .get('matricule')
    ?.valueChanges.subscribe((value) => {
      // ❌ ignore vide / invalide
      if (!value || value <= 0) return;

      this.agentService.getByMatricule(value).subscribe(agent => {
        if (agent && !this.editingAgent) {
          this.prefillForm(agent);
        }
      });
    });
}


  initForm() {
    this.agentForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      matricule: [
    null,
    [
      Validators.required,
      Validators.min(1),
      Validators.pattern('^[1-9][0-9]*$'),
    ],
  ],
      direction: ['', Validators.required],
      heureArrivee: [''],
      heureDepart: [''],
      motif: [''],
      signature: ['']
    });
  }

  loadAgents() {
    this.isLoading = true;
    this.agentService.getAgents().subscribe({
      next: (data) => {
        this.agents = data;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

 onSubmit(): void {
  if (this.agentForm.invalid) {
    this.agentForm.markAllAsTouched();
    return;
  }

  const data = { ...this.agentForm.getRawValue() };

  // 🔐 Sécurité frontend :
  // USER ne peut PAS modifier les horaires (mais peut les créer)
  if (this.editingAgent && !this.isAdmin) {
    delete data.heureArrivee;
    delete data.heureDepart;
  }

  if (this.editingAgent) {
    this.agentService
      .updateAgent(this.editingAgent.id!, data)
      .subscribe({
        next: () => {
          alert('✅ Agent modifié avec succès');
          this.loadAgents();
          this.cancelEdit();
        },
        error: () => alert('❌ Erreur lors de la modification'),
      });
  } else {
    this.agentService.addAgent(data).subscribe({
      next: () => {
        alert('✅ Agent ajouté avec succès');
        this.loadAgents();
        this.agentForm.reset();
      },
      error: () => alert("❌ Erreur lors de l'ajout"),
    });
  }
}




  editAgent(agent: Agent): void {
  this.editingAgent = agent;

  this.agentForm.patchValue({
    nom: agent.nom,
    prenom: agent.prenom,
    matricule : agent.matricule,
    direction: agent.direction,
    heureArrivee: agent.heureArrivee,
    heureDepart: agent.heureDepart,
    motif: agent.motif,
    signature: agent.signature,
  });

  // 🔒 Désactiver les champs horaires
   if (!this.isAdmin) {
  this.agentForm.get('heureArrivee')?.disable();
  this.agentForm.get('heureDepart')?.disable();
   }
}


  deleteAgent(id: number) {
    if (confirm('Supprimer cet agent ?')) {
      this.agentService.deleteAgent(id).subscribe(() => {
        alert('✅ Agent supprimé avec succès');
        this.loadAgents();
      });
    }
  }

  cancelEdit() {
    this.editingAgent = null;
    this.agentForm.reset();


     this.agentForm.get('heureArrivee')?.enable();
     this.agentForm.get('heureDepart')?.enable();

  }
  blockInvalidKeys(event: KeyboardEvent) {
  const invalidKeys = ['e', 'E', '+', '-', ',', '.'];
  if (invalidKeys.includes(event.key)) {
    event.preventDefault();
  }
}
}
