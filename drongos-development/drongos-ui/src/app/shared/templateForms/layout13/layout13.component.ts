import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

export interface User {
  email: string;
  password: string;
}

@Component({
  selector: 'app-layout13',
  templateUrl: './layout13.component.html',
  styleUrl: './layout13.component.scss'
})

export class Layout13Component {
  user: User = {
    email: '',
    password: ''
  };

  onSubmit(form: any): void {
    if (form.valid) {
      console.log('Form Submitted!', form.value);
    }
  }
}