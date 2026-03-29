import { Component } from '@angular/core';
import { Servicefornitori } from '../../servicefornitori';

@Component({
  selector: 'app-fornitoriesteri',
  imports: [],
  templateUrl: './fornitoriesteri.html',
  styleUrl: './fornitoriesteri.css'
})
export class Fornitoriesteri {
  personestere: any;

  constructor(private servicefornitori: Servicefornitori) {
    this.personestere = this.servicefornitori.getPersoneStraniere();
  }

}
