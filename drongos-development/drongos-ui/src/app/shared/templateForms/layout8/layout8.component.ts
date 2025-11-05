import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-layout8',
  templateUrl: './layout8.component.html',
  styleUrl: './layout8.component.scss'
})
export class Layout8Component {
  submitted = false;

  onSubmit(form: NgForm) {
    this.submitted = true;

    if (form.valid) {
      console.log('Form Submitted!', form.value);
      // Handle form submission logic here
    }
  }
}
