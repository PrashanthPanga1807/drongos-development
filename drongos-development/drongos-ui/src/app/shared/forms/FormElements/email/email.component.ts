import { Component } from '@angular/core';
import { EmailInputElement } from '../../../../feature/model/element-data';

@Component({
  selector: 'app-email',
  templateUrl: './email.component.html',
  styleUrls: ['./email.component.scss']
})
export class EmailComponent {
  data: Array<EmailInputElement> = [
    {
      plchldr: 'Enter your email',
      req: true,
      type: '',
      action: '',
      fntSz: '',
      fntWt: '',
      fntStl: '',
      fntFam: '',
      icon: '',
      Size: 'form-control-sm'
    }
  ];
}
