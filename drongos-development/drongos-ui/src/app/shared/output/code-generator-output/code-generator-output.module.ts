import { CodeGeneratorOutputComponent } from './code-generator-output.component';


import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CodeGeneratorOutputRoutingModule } from './code-generator-output-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { JsonStringifyPipe } from '../jsonStringyPipe';


@NgModule({
  declarations: [CodeGeneratorOutputComponent,JsonStringifyPipe],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CodeGeneratorOutputRoutingModule
  ]
})
export class CodeGeneratorOutputModule { }
