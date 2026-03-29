import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-popup',
  imports: [CommonModule],
  templateUrl: './popup.html',
  styleUrl: './popup.css'
})
export class Popup {
  mostramsg = false;

  mostra() {
    this.mostramsg = true;
  }
  nascondi() {
    this.mostramsg = false;
  }
 

}
