import { Component } from '@angular/core';
 import { RangeSliderElement } from '../../../../feature/model/element-data';

@Component({
  selector: 'app-range',
  templateUrl: './range.component.html',
  styleUrl: './range.component.scss'
})
export class RangeComponent {
data: Array<RangeSliderElement>=[
  {
    state: '',
    step: 0,
    val: 0,
    type: '',
    action: '',
    minVal: 0,
    maxVal: 0,
    Size: 'form-control-sm'
  }
]
}
