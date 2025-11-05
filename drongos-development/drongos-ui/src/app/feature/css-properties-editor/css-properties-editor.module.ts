import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CssPropertiesEditorComponent } from './css-properties-editor.component';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [CssPropertiesEditorComponent],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [CssPropertiesEditorComponent]
})
export class CssPropertiesEditorModule { }
