import { Component } from '@angular/core';
import { Servicefornitori } from '../../servicefornitori';
import { ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-fornitorestero',
  imports: [],
  templateUrl: './fornitorestero.html',
  styleUrl: './fornitorestero.css'
})
export class Fornitorestero {
  id!: number;
  personastranieraselezionata: any;

  constructor(private route: ActivatedRoute, private servicefornitori: Servicefornitori) {
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.id = +params.get('id')!;
      this.personastranieraselezionata = this.servicefornitori.getPersonaStraniera(this.id);
      console.log(this.personastranieraselezionata);
    });
  }

}
