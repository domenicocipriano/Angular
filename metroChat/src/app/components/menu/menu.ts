import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'menu',
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {
  links = ['Treni','Preferiti','Login'];


}
