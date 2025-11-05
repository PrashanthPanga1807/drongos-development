import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CssPropertiesEditorModule } from '../css-properties-editor/css-properties-editor.module';
import { FormsModule } from '@angular/forms';
import { GroupButtonModule } from '../group-button/group-button.module';
import { AccordionModule } from '../accordion/accordion.module';
import { FrameComponentModule } from '../frame-component/frame-component.module';
import { SharedModule } from '../../shared/shared.module';
import { DrongosMainComponent } from './drongos-main.component';
import { ViewPortModule } from '../view-port/view-port.module';
import { LeftNavModule } from '../left-nav/left-nav.module';
import { RightNavModule } from '../right-nav/right-nav.module';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { HeaderModule } from '../header/header.module';



@NgModule({
  declarations: [
    DrongosMainComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    CssPropertiesEditorModule,
    GroupButtonModule,
    AccordionModule,
    FrameComponentModule,
    SharedModule,
    LeftNavModule,
    ViewPortModule,
    RightNavModule,
    DragDropModule,
    HeaderModule
    
  ],
  exports: [DrongosMainComponent,
  ]
})
export class DrongosMainModule { }
