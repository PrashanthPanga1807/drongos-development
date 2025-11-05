import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FrameComponentComponent } from './frame-component.component';
import { AspectRatioModule } from '../aspect-ratio/aspect-ratio.module';



@NgModule({
  declarations: [FrameComponentComponent],
  imports: [
    CommonModule,
    AspectRatioModule
  ],
  exports: [FrameComponentComponent]
})
export class FrameComponentModule { }
