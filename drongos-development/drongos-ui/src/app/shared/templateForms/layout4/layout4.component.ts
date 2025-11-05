import { Component } from '@angular/core';

@Component({
  selector: 'app-layout4',
  templateUrl: './layout4.component.html',
  styleUrl: './layout4.component.scss'
})
export class Layout4Component {
  model = {
    fullName: '',
    email: '',
    dob: '',
    mobile: '',
    gender: '',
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
