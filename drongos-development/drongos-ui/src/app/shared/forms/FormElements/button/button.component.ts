import {  Component } from '@angular/core';
import { ElementButton } from '../../../../feature/model/element-data';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent{
  buttonClass!: string

  data:Array<ElementButton>=[
    {
      state: '',
      icon: '',
      lbl: 'submit',
      buttonType: '',
      type: '',
      action: '',
      clr: '',
      bgClr: '',
      fntSz: '',
      fntWt: '',
      fntStl: '',
      fntFam: '',
      Size: 'btn',
      buttonStretch: false
    }
  ]

}