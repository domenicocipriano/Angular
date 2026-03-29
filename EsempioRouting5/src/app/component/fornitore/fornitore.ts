import { Component } from '@angular/core';
import { Servicefornitori } from '../../servicefornitori';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fornitore',
  imports: [CommonModule],
  templateUrl: './fornitore.html',
  styleUrl: './fornitore.css'
})
export class Fornitore {
  id!: number;
  personaselezionata: any;

  constructor(private route: ActivatedRoute, private servicefornitori: Servicefornitori) {
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.id = +params.get('id')!;
      this.personaselezionata = this.servicefornitori.getPersona(this.id);
      console.log(this.personaselezionata);
    });
  }

}
