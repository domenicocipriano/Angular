import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'menu',
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {
  /*
  links_menu_1:string;
  links_menu_2:string;
  links_menu_3:string;
  constructor() {
    this.links_menu_1 = "Treni";
    this.links_menu_2 = "Preferiti";
    this.links_menu_3 = "Login";
  }
  */
  links = ["Treni", "Preferiti", "Login"];

}
