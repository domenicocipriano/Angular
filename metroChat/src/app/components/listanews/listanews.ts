import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { News } from '../model/news.model';


@Component({
  selector: 'listanews',
  imports: [CommonModule],
  templateUrl: './listanews.html',
  styleUrl: './listanews.css'
})
export class Listanews {
  /*
  listanews = [
    {titolo: 'Titolo notizia 1', descrizione: 'Descrizione notizia 1'},
    {titolo: 'Titolo notizia 2', descrizione: 'Descrizione notizia 2'},
    {titolo: 'Titolo notizia 3', descrizione: 'Descrizione notizia 3'}
  ];
  */
 
  listanews: News[]=[]
  

  
  constructor() {
    this.listanews.push(new News(1,"Titolo notizia 1", "Descrizione notizia 1"));
    this.listanews.push(new News(2,"Titolo notizia 2", "Descrizione notizia 2"));
    this.listanews.push(new News(3,"Titolo notizia 3", "Descrizione notizia 3"));
  }
  dettaglio(id: number) {
    alert("Dettaglio notizia con id: "+id);
    // Qui potresti implementare la logica per mostrare i dettagli della notizia
  }
  /*
  elimina(event: Event) {
    
    alert(event.target);
    // Qui potresti implementare la logica per eliminare la notizia
  }
  */ 

}
