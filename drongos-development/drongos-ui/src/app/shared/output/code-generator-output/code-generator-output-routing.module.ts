import { CodeGeneratorOutputComponent } from './code-generator-output.component';



import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [{ path: '', component: CodeGeneratorOutputComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CodeGeneratorOutputRoutingModule { }
