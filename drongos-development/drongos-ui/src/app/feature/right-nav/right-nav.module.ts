import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CssPropertiesEditorModule } from '../css-properties-editor/css-properties-editor.module';
import { FormsModule } from '@angular/forms';
import { GroupButtonModule } from '../group-button/group-button.module';
import { AccordionModule } from '../accordion/accordion.module';
import { FrameComponentModule } from '../frame-component/frame-component.module';
import { SharedModule } from '../../shared/shared.module';
import { RightNavComponent } from './right-nav.component';


@NgModule({
  declarations: [
    RightNavComponent,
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
  exports: [RightNavComponent]
})
export class RightNavModule { }
