import { Component } from '@angular/core';
import { CheckboxElement } from '../../../../feature/model/element-data';
 
@Component({
  selector: 'app-checkbox',
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss']
})
export class CheckboxComponent {
  data:Array<CheckboxElement>=[
    {
      state: '',
      text: '',
      chkd: false,
      type: '',
      action: '',
      fntSz: '',
      fntWt: '',
      fntStl: '',
      fntFam: '',
    }
  ]
}
