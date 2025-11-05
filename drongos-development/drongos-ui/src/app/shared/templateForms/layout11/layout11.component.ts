import { Component } from '@angular/core';

@Component({
  selector: 'app-layout11',
  templateUrl: './layout11.component.html',
  styleUrl: './layout11.component.scss'
})
export class Layout11Component {
  model = {
    firstname: '',
    lastname:'',
    email: '',
    phone: '',
    message: ''
  };

  onSubmit(contactForm: any) {
    if (contactForm.valid) {
      console.log('Form Submitted:', this.model);
      // You can send this.model to your server or process it as needed
    }
  }
}
