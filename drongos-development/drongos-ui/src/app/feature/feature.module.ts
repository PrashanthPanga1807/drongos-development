import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScreenLayoutModule } from './screen-layout/screen-layout.module';
import { GroupButtonModule } from './group-button/group-button.module';
import { FrameComponentModule } from './frame-component/frame-component.module';
import { AspectRatioModule } from './aspect-ratio/aspect-ratio.module';
import { AccordionModule } from './accordion/accordion.module';
import { CssPropertiesEditorModule } from './css-properties-editor/css-properties-editor.module';
import { FormsModule } from '@angular/forms';
import { DrongosMainModule } from './drongos-main/drongos-main.module';



@NgModule({
  declarations: [
    
  
  ],
  imports: [
    CommonModule,
    FormsModule,
    ScreenLayoutModule,
    GroupButtonModule,
    FrameComponentModule,
    AspectRatioModule,
    AccordionModule,
    CssPropertiesEditorModule,
    DrongosMainModule,
    
  ],
  exports: [
    ScreenLayoutModule,
    GroupButtonModule,
    FrameComponentModule,
    AspectRatioModule,
    AccordionModule,
    CssPropertiesEditorModule,
  ]
})
export class FeatureModule { }
