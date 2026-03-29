import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-metro',
  imports: [CommonModule],
  templateUrl: './metro.html',
  styleUrl: './metro.css'
})
export class Metro {
  //@Input() datiIn!: Metro;
  //@Input() items!: string;
 // @Input() datiOggetti!: string[];
  //@Input() listaOggetti!: { id: number, nome: string, descrizione: string, prezzo: number }[];
  @Input() listametro!: { idt: string, linea: string, numchatting: number, tempo: number }[];
  @Input() ora!:number
}
