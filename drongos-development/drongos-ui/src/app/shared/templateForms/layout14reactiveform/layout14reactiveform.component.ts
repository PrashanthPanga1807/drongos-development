import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-layout14reactiveform',
  templateUrl: './layout14reactiveform.component.html',
  styleUrl: './layout14reactiveform.component.scss'
})
export class Layout14reactiveformComponent implements OnInit {
  loginForm!: FormGroup;
  fields = [
    { id: 'email', label: 'Email', type: 'email', name: 'email', required: true },
    { id: 'password', label: 'Password', type: 'password', name: 'password', required: true, minlength: 6 }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get formControl() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      console.log('Form Submitted', this.loginForm.value);
    }
  }
}
