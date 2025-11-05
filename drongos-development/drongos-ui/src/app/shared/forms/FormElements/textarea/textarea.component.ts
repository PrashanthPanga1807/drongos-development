import { Component, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';
import { TextAreaElement } from '../../../../feature/model/element-data';

@Component({
  selector: 'app-textarea',
  templateUrl: './textarea.component.html',
  styleUrl: './textarea.component.scss'
})
export class TextareaComponent {
  // rows!: number;
  // cols!: number;
  // placeholder: string = '';
  // name: string = '';
  // cssProperties: { [key: string]: string } = {};

  data: Array<TextAreaElement> = [
    {
      row: 0,
      plchldr: '',
      type: '',
      action: '',
      col: 0,
      fntSz: '',
      fntWt: '',
      fntStl: '',
      fntFam: '',
      Size: 'form-control-sm'
    }
  ]

  constructor() { }

}