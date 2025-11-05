import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScreenLayoutComponent } from './screen-layout.component';
import { CssPropertiesEditorModule } from '../css-properties-editor/css-properties-editor.module';
import { FormsModule } from '@angular/forms';
import { GroupButtonModule } from '../group-button/group-button.module';
import { AccordionModule } from '../accordion/accordion.module';
import { FrameComponentModule } from '../frame-component/frame-component.module';
import { SharedModule } from '../../shared/shared.module';




@NgModule({
  declarations: [
    ScreenLayoutComponent,
     
  ],
  imports: [
    CommonModule,
    FormsModule,
    CssPropertiesEditorModule,
    GroupButtonModule,
    AccordionModule,
    FrameComponentModule,
    SharedModule,
  ],
  exports: [ScreenLayoutComponent]
})
export class ScreenLayoutModule { }
