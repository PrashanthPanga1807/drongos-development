import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-layout3',
  templateUrl: './layout3.component.html',
  styleUrl: './layout3.component.scss'
})
export class Layout3Component {
  submitted = false;

  onSubmit(form: NgForm) {
    this.submitted = true;

    if (form.valid) {
      console.log('Form Submitted!', form.value);
      // Handle form submission logic here
    }
  }
}
