import { Component } from '@angular/core';

@Component({
  selector: 'app-layout15',
  templateUrl: './layout15.component.html',
  styleUrl: './layout15.component.scss'
})
export class Layout15Component {
  model: any = {};

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Form Submitted!', this.model);
    }
  }
}
