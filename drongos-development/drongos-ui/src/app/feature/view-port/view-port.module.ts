import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CssPropertiesEditorModule } from '../css-properties-editor/css-properties-editor.module';
import { FormsModule } from '@angular/forms';
import { GroupButtonModule } from '../group-button/group-button.module';
import { AccordionModule } from '../accordion/accordion.module';
import { FrameComponentModule } from '../frame-component/frame-component.module';
import { SharedModule } from '../../shared/shared.module';
import { ViewPortComponent } from './view-port.component';
import { DragDropModule } from '@angular/cdk/drag-drop';



@NgModule({
  declarations: [
    ViewPortComponent,
     
  ],
  imports: [
    CommonModule,
    FormsModule,
    CssPropertiesEditorModule,
    GroupButtonModule,
    AccordionModule,
    FrameComponentModule,
    SharedModule,
    DragDropModule
  ],
  exports: [ViewPortComponent]
})
export class ViewPortModule { }
