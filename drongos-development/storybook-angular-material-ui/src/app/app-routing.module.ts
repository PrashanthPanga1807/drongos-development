import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CodeGeneratorOutputComponent } from './output/code-generator-output/code-generator-output.component';

const routes: Routes = [
  {path: 'angular-material-generator/form', component: CodeGeneratorOutputComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
