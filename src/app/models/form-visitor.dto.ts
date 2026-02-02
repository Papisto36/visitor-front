export interface FormVisitor {
  date : string;
  heure : string,
  meridien : 'AM'| 'PM',
  nom : string;
  prenom : string;
  cin:string;
  telephone : number | null;
  compagnie : string,
  nomDuVisite : string,
  prenomDuVisite : string ,
  raison : string,
  notes : string;
}
