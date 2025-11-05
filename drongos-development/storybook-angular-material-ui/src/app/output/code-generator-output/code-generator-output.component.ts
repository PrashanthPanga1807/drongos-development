import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-code-generator-output',
  templateUrl: './code-generator-output.component.html',
  styleUrls: ['./code-generator-output.component.scss']
})
export class CodeGeneratorOutputComponent implements OnInit {

  formData: any = {};

  constructor() { }

  ngOnInit(): void {
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Form submitted successfully!', this.formData);
      form.resetForm();
    } else {
      console.log('Form is invalid');
    }
  }

}