import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Messaggio } from '../model/messaggio.model';
import { LISTAMESSAGGI } from '../dati/messaggiremoti';

@Component({
  selector: 'chat',
  imports: [CommonModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class Chat {
  listamessaggi: Messaggio[] = LISTAMESSAGGI

}
