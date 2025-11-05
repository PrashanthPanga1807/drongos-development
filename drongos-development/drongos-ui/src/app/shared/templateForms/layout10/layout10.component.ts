import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';


@Component({
  selector: 'app-layout10',
  templateUrl: './layout10.component.html',
  styleUrls: ['./layout10.component.scss']
})
export class Layout10Component {
  model: any = {};

  titleOptions = [
    { value: 'mr', label: 'Mr.' },
    { value: 'ms', label: 'Ms.' },
    { value: 'dr', label: 'Dr.' }
  ];

  positionOptions = [
    { value: 'manager', label: 'Manager' },
    { value: 'developer', label: 'Developer' },
    { value: 'analyst', label: 'Analyst' }
  ];

  companyOptions = [
    { value: 'companyA', label: 'Company A' },
    { value: 'companyB', label: 'Company B' },
    { value: 'companyC', label: 'Company C' }
  ];
  
  employeesOptions = [
    { value: '1-10', label: '1-10' },
    { value: '11-50', label: '11-50' },
    { value: '51-200', label: '51-200' },
    { value: '201+', label: '201+' }
  ];

  onSubmit(form: any): void {
    if (form.valid) {
      console.log('Form Submitted!', this.model);
    }
  }
}
