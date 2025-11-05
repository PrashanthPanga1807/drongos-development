import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';


export interface User {
  email: string;
  password: string;
}

@Component({
  selector: 'app-layout14',
  templateUrl: './layout14.component.html',
  styleUrl: './layout14.component.scss'
})
export class Layout14Component {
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