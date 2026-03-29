import { CommonModule } from '@angular/common';
import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-prova',
  imports: [CommonModule],
  templateUrl: './prova.html',
  styleUrl: './prova.css'
})
export class Prova {
  @Input() data: any; // Input property to receive data from parent componen

}
