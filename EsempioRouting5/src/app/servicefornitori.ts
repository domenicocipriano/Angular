import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Servicefornitori {
  persone = [
    {id:1, nome:'Mario',cognome:'Rossi', indirizzo:'Via Roma 1, Milano', telefono:'02-123456'},
    {id:2, nome:'Luigi', cognome: 'Bianchi', indirizzo:'Via Milano 2, Roma', telefono:'06-654321'},
    {id:3, nome:'Giovanni',cognome:'Verdi', indirizzo:'Via Napoli 3, Napoli', telefono:'081-987654'}
  ]
  personestraniere = [
    {id:4, nome:'John',cognome:'Doe', indirizzo:'123 Main St, Anytown, USA', telefono:'555-1234'},
    {id:5, nome:'Jane', cognome: 'Smith', indirizzo:'456 Oak Ave, Sometown, UK', telefono:'020-5678'},
    {id:6, nome:'Hans',cognome:'Müller', indirizzo:'789 Lindenstrasse, Berlin, Germany', telefono:'030-8765'}
  ]

  getPersone(){
    return this.persone;
  }
  getPersona(index: number){
    return this.persone[index];
  }
  getPersoneStraniere(){
    return this.personestraniere;
  }
  getPersonaStraniera(index: number){
    return this.personestraniere[index];
  }
  
  
}
