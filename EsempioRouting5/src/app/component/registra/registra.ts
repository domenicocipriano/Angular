import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, NgForm } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {MatSelectModule} from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-registra',
  imports: [ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,MatSelectModule, FormsModule,CommonModule],
  templateUrl: './registra.html',
  styleUrl: './registra.css'
})
export class Registra {
  items: any;
  //model = {
  //  cognome: '',
  //  email: '',
  //  anni: ''
  //};
  persona = {
    cognome: '',
    email: '',
    anni: ''
  };
  //form: FormGroup;

  persone: any[] = [];
  constructor() {}


  //constructor(private fb: FormBuilder) {

    //this.form = this.fb.group ({
    //name: ['', Validators.required],
    //email: ['', [Validators.required, Validators.email]],
    //password: ['', Validators.required]
  //});
  //}
  

  //onSubmit() {
    //if (this.form.valid) {
      //console.log('Dati registrazione:', this.form.value);
      //alert('Registrazione avvenuta con successo!');
    //}
 // }
  onSubmit2(form: NgForm) {
    if (form.valid) {
      this.persona = form.value;
      this.persone.push({ ...form.value });
      console.log('Dati registrazione:', this.persona);
    }
  }


}
