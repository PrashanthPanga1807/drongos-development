import { ChangeDetectorRef, Component } from '@angular/core';
import { DatePickerElement } from '../../../../feature/model/element-data';

@Component({
  selector: 'app-date',
  templateUrl: './date.component.html',
  styleUrl: './date.component.scss'
})
export class DateComponent {
  data: Array<DatePickerElement> = [
    {
      slctdDate: '',
      type: '',
      action: '',
      minD: '',
      maxD: '',
      val: '',
      Size: 'form-control-sm'
    }
  ];

  constructor(private cdr: ChangeDetectorRef) {}

  onDateChange(event: any) {
    this.data[0].slctdDate = event;  // Fix: use the event directly
    this.cdr.detectChanges(); 
  }
  }
  
