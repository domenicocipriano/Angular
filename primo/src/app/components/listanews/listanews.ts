import { Component } from '@angular/core';
import { News } from '../model/news.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'listanews',
  imports: [CommonModule],
  templateUrl: './listanews.html',
  styleUrl: './listanews.css'
})
export class Listanews {
  listanew: News[]=[];

  constructor(){
    this.listanew.push(
      new News(1,"titolo notizia 1","Descrizione notizia 1"),
      new News(2,"titolo notizia 2","descrizione notizia 2")

    )
  }
  dettaglio(id:number){
    alert(id);
  }


}
