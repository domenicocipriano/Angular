import { Component } from '@angular/core';
import { Servicefornitori } from '../../servicefornitori';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';



@Component({
  selector: 'app-fornitori',
  imports: [CommonModule, RouterLink, RouterOutlet,MatButtonModule, MatToolbarModule],
  templateUrl: './fornitori.html',
  styleUrl: './fornitori.css'
})
export class Fornitori {
  persone: any;
  personestere: any;

  constructor(private servicefornitori: Servicefornitori) {
    this.persone = this.servicefornitori.getPersone();
    this.personestere = this.servicefornitori.getPersoneStraniere();
  }

}
