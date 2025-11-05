import { Component } from '@angular/core';

@Component({
  selector: 'app-layout5',
  templateUrl: './layout5.component.html',
  styleUrl: './layout5.component.scss'
})
export class Layout5Component {
  onSubmit(form: any) {
    if (form.valid) {
      console.log('Form Submitted!', form.value);
    } else {
      console.log('Form is invalid!');
    }
  }
}
