import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ClientiesteriModel } from '../../model/clientiesteri.model';

@Component({
  selector: 'app-clientiesteri',
  imports: [CommonModule],
  templateUrl: './clientiesteri.html',
  styleUrl: './clientiesteri.css'
})
export class Clientiesteri {
  @Input() datiIn: any;
  @Input() datiInC!: ClientiesteriModel;
  nome: string = "Domyc79";
  cognome: string = "Cipriano";


}
