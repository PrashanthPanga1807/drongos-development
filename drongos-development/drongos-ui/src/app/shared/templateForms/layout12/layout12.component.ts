import { Component } from '@angular/core';

@Component({
  selector: 'app-layout12',
  templateUrl: './layout12.component.html',
  styleUrl: './layout12.component.scss'
})
export class Layout12Component {
  model = {
    productName: '',
    rating: '',
    feedbackComments: ''
  };

  ratingOptions = [1, 2, 3, 4, 5];  // Options for the rating dropdown

  onSubmit(form: any) {
    if (form.valid) {
      // Handle form submission
      console.log('Feedback Submitted!', this.model);
    }
  }
}
