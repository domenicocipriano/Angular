import { Component,Input} from '@angular/core';
import { Metro } from '../model/metro.model'
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ca-metro',
  imports: [CommonModule],
  templateUrl: './metro.html',
  styleUrl: './metro.css'
})
export class MetroComponent {
  @Input() datiIn!: Metro;
  constructor(){

  }
}
