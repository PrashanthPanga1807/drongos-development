import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AspectRatioComponent } from './aspect-ratio.component';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [AspectRatioComponent],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [AspectRatioComponent]
})
export class AspectRatioModule { }
