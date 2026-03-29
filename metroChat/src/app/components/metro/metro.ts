import { CommonModule } from '@angular/common';
import { Component, Input  } from '@angular/core';
import { Metro } from '../model/metro.model';


@Component({
  selector: 'metro',
  imports: [CommonModule],
  templateUrl: './metro.html',
  styleUrl: './metro.css'
})
export class MetroComponent {
  constructor() {
  }
  @Input() datiIn:any;
  
    

}
