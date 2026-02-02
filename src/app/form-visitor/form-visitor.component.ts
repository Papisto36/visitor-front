import { Component, OnInit } from '@angular/core';
import { FormVisitor } from '../models/form-visitor.dto';

@Component({
  selector: 'app-form-visitor',
  templateUrl: './form-visitor.component.html',
  styleUrls: ['./form-visitor.component.css']
})
export class FormVisitorComponent implements OnInit {

  visitor : FormVisitor = {
    date : '',
    heure : '',
    meridien : 'AM',
    nom : '',
    prenom : '',
    cin : '',
    telephone : null,
    compagnie : '',
    nomDuVisite : '',
    prenomDuVisite : '',
    raison : '',
    notes : '',

  }

  constructor() { }

  ngOnInit() {
  }

  onSubmit() {
  const formattedDateTime = this.getFullDateTime();

  console.log('🕒 Date complète :', formattedDateTime);
  console.log('🧍 Visiteur :', this.visitor);
}

getFullDateTime(): string {
  const [hourStr, minuteStr] = this.visitor.heure.split(':');
  let hour = parseInt(hourStr, 10);
  const minute = parseInt(minuteStr, 10);
  const meridien = this.visitor.meridien;

  if (meridien === 'PM' && hour < 12) {
    hour += 12;
  } else if (meridien === 'AM' && hour === 12) {
    hour = 0;
  }

  // Format final : yyyy-MM-dd HH:mm
  const datePart = this.visitor.date;
  const hourFormatted = hour.toString().padStart(2, '0');
  const minuteFormatted = minute.toString().padStart(2, '0');

  return `${datePart} ${hourFormatted}:${minuteFormatted}`;
}

}
