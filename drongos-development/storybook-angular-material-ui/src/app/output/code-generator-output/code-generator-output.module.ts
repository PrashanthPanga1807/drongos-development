import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { CodeGeneratorOutputComponent } from './code-generator-output.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; 
import { MatGridListModule } from '@angular/material/grid-list';
import { FlexLayoutModule } from '@angular/flex-layout';
import { CodeGeneratorOutputRoutingModule } from './code-generator-output-routing.module';
import { MatTableModule } from '@angular/material/table';

@NgModule({
  declarations: [CodeGeneratorOutputComponent],
  imports: [
    CommonModule,
    FormsModule,             
    ReactiveFormsModule, 
    CodeGeneratorOutputRoutingModule,
    MatTableModule,
    MatInputModule, 
    MatFormFieldModule, 
    MatCardModule, 
    MatGridListModule,
    FlexLayoutModule, 
    MatButtonModule, 
    MatCheckboxModule, 
    MatRadioModule, 
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  exports: [
    CodeGeneratorOutputComponent
  ]
})
export class CodeGeneratorOutputModule { }
