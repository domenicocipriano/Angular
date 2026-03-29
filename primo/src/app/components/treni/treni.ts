import { Component } from '@angular/core';
import { Metro } from '../model/metro.model'
import { CommonModule } from '@angular/common';
import { LISTAMETRO } from '../dati/metroremoti';
import { MetroComponent } from '../metro/metro';


@Component({
  selector: 'treni',
  imports: [CommonModule, MetroComponent],
  templateUrl: './treni.html',
  styleUrl: './treni.css'
})

export class Treni {
  listametro: Metro[];
  constructor(){
    this.listametro=LISTAMETRO;
  }
  dettaglio(id:number){
    alert("id treno "+id);
  }
  colora(){

  }


/*
  constructor(){
    this.listatreni.push({
      idt:5,linea:"rossa",numchatting:5,tempo:23000
    })
  }
    */
   /*
  constructor(){
    this.listatreni.push(
      new Metro(1,"linea Rossa",3,2500)

    )
      */
    

    
      
  }
  


