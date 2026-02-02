export interface Agent {
  id?: number;
  date?: string;

  nom: string;
  prenom: string;
  matricule: string;
  direction: string;

  heureArrivee: string;
  heureDepart: string;

  motif?: string;
  signature?: string;
}
