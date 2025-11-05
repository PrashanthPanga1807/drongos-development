import { Component } from '@angular/core';

@Component({
  selector: 'app-layout7',
  templateUrl: './layout7.component.html',
  styleUrl: './layout7.component.scss'
})
export class Layout7Component {
  model = {
    fullName: '',
    email: '',
    dob: '',
    mobile: '',
    // gender: '',
    occupation: '',
    address: '',
    country: '',
    postalCode: '',
  };
  
  countries = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany'];

  submitted:boolean=false;

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Form Submitted!', this.model);
      // You can also send this data to your server or perform other actions
      this.submitted=true;
    }
  }
}
