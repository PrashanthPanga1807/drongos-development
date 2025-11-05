import { Component, ElementRef, Renderer2, OnInit, Input } from '@angular/core';
import { InputElement } from '../../../../feature/model/element-data';

@Component({
  selector: 'app-text-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss']
})
export class InputComponent {

  data: Array<InputElement> = [
    {
      plchldr: '',
      inputType: 'text',
      type: '',
      action: '',
      wdt: '',
      ht: '',
      brdrClr: '',
      fntSz: '',
      fntWt: '',
      fntStl: '',
      fntFam: '',
      icon: '',
      req: true,
      minL: 2,
      maxL: 50,
      ptrn: '^[a-zA-Z0-9_]+$',
      ptrnErrMsg: 'Field must contain only letters, numbers, and underscores',
      reqErrMsg: 'Field is required',
      Size: 'form-control-sm'
    }
];

  constructor() { }
}
