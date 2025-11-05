import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-layout2',
  templateUrl: './layout2.component.html',
  styleUrl: './layout2.component.scss'
})
export class Layout2Component {
  submitted = false;

  onSubmit(form: NgForm) {
    this.submitted = true;

    if (form.valid) {
      console.log('Form Submitted!', form.value);
      // Handle form submission logic here
    }
  }
}
