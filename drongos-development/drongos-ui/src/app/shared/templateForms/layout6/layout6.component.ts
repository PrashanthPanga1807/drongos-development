import { Component } from '@angular/core';

@Component({
  selector: 'app-layout6',
  templateUrl: './layout6.component.html',
  styleUrl: './layout6.component.scss'
})
export class Layout6Component {
  application = {
    fullName: '',
    email: '',
    phone: '',
    position: '',
    resume: '',
    coverLetter: '',
    agree: false,
  };

  onSubmit(form:any) {
    if (form.valid) {
      console.log('Application Submitted!', this.application);
    }
  }
}
