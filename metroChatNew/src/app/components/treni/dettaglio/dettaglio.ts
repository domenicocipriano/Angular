import { Component,Input } from '@angular/core';
import { Metro } from '../../metro/metro';
import { Treni } from '../treni';

@Component({
  selector: 'app-dettaglio',
  imports: [],
  templateUrl: './dettaglio.html',
  styleUrl: './dettaglio.css'
})
export class Dettaglio {
  @Input() data:any;
  
}
