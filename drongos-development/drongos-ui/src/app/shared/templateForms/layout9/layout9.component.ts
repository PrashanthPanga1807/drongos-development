import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-layout9',
  templateUrl: './layout9.component.html',
  styleUrl: './layout9.component.scss'
})
export class Layout9Component {

  model = {
    fullName: '',
    lastName: '',
    userName: '',
    email: '',
    password: '',
    terms: false
  };

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Form Submitted!', this.model);
    }
  }

  }

