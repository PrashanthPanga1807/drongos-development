  import { Component, ElementRef, EventEmitter, Input, Output, Renderer2 } from '@angular/core';
  import { RadioButtonElement } from '../../../../feature/model/element-data';

  @Component({
    selector: 'app-radiobutton',
    templateUrl: './radiobutton.component.html',
    styleUrls: ['./radiobutton.component.scss']
  })
  export class RadiobuttonComponent {
    data: Array<RadioButtonElement> = [
      {
        state: '',
        lbl: '',
        type: '',
        action: '',
        text: '',
        fntSz: '',
        fntWt: '',
        fntStl: '',
        fntFam: '',
      }
    ]

  }