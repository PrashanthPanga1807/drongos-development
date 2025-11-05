import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-layout1',
  templateUrl: './layout1.component.html',
  styleUrl: './layout1.component.scss'
})
export class Layout1Component {
  submitted = false;
  cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'];
  countries = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany'];

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.submitted = true;
      // Handle form submission logic here (e.g., send data to the server)
      console.log('Form Submitted:', form.value);
    }
  }
}
