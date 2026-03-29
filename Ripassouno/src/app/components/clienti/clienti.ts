import { Component, ViewChild } from '@angular/core';
import { CLIENTI } from '../../dati/clientiremoti';
import { Clienti } from '../../model/clienti.model';
import { CommonModule } from '@angular/common';
import { Clientiesteri } from '../clientiesteri/clientiesteri';
import { CLIENTIESTERI } from '../../dati/clientiesteriremoti';
import { ClientiesteriModel } from '../../model/clientiesteri.model';
import { Popup } from "../popup/popup";

@Component({
  selector: 'app-clienti',
  imports: [CommonModule, Clientiesteri, Popup],
  templateUrl: './clienti.html',
  styleUrl: './clienti.css'
})
export class ClientiApp {
  @ViewChild(Popup) msg!: Popup; // riferimento al componente popup
  listaclienti: Clienti[];
  listaclientiesteri: ClientiesteriModel[];
  @ViewChild(Clientiesteri)clientiesteri!: Clientiesteri;
  constructor() {
    this.listaclienti = CLIENTI;
    this.listaclientiesteri = CLIENTIESTERI;
  }
  mostraMsg() {
    this.msg.mostra();
  }

}
