import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PATH as AUTH_CALLBACK_PATH } from './core/auth-callback';
import { authGuard } from './core/auth-guard/auth.guard';
import { DrongosMainComponent } from './feature/drongos-main/drongos-main.component';
import { Layout1Component } from './shared/templateForms/layout1/layout1.component';
import { Layout2Component } from './shared/templateForms/layout2/layout2.component';
import { Layout3Component } from './shared/templateForms/layout3/layout3.component';
import { Layout4Component } from './shared/templateForms/layout4/layout4.component';
import { Layout5Component } from './shared/templateForms/layout5/layout5.component';
import { Layout6Component } from './shared/templateForms/layout6/layout6.component';
import { Layout7Component } from './shared/templateForms/layout7/layout7.component';
import { Layout8Component } from './shared/templateForms/layout8/layout8.component';
import { Layout9Component } from './shared/templateForms/layout9/layout9.component';
import { Layout10Component } from './shared/templateForms/layout10/layout10.component';
import { Layout11Component } from './shared/templateForms/layout11/layout11.component';
import { Layout12Component } from './shared/templateForms/layout12/layout12.component';
import { ScreenLayoutComponent } from './feature/screen-layout/screen-layout.component';
import { Layout13Component } from './shared/templateForms/layout13/layout13.component';
import { Layout13reactiveformComponent } from './shared/templateForms/layout13reactiveform/layout13reactiveform.component';
import { Layout14Component } from './shared/templateForms/layout14/layout14.component';
import { Layout14reactiveformComponent } from './shared/templateForms/layout14reactiveform/layout14reactiveform.component';
import { Layout15Component } from './shared/templateForms/layout15/layout15.component';
import { Layout16Component } from './shared/templateForms/layout16/layout16.component';
import { CodeGeneratorComponent } from './shared/CodeGenerator/code-generator/code-generator.component';
import { CodeGeneratorOutputComponent } from './shared/output/code-generator-output/code-generator-output.component';


const routes: Routes = [
  { path: '', redirectTo: 'screen', pathMatch: 'full' },
  { path: 'screen', component: DrongosMainComponent },
  { path: 'screen', component: ScreenLayoutComponent },
  { path: 'layout1', component: Layout1Component },
  { path: 'layout2', component: Layout2Component },
  { path: 'layout3', component: Layout3Component },
  { path: 'layout4', component: Layout4Component },
  { path: 'layout5', component: Layout5Component },
  { path: 'layout6', component: Layout6Component },
  { path: 'layout7', component: Layout7Component },
  { path: 'layout8', component: Layout8Component },
  { path: 'layout9', component: Layout9Component },
  { path: 'layout10', component: Layout10Component },
  { path: 'layout11', component: Layout11Component },
  { path: 'layout12', component: Layout12Component },
  { path: 'layout13', component: Layout13Component },
  {path: 'layout13reactive', component: Layout13reactiveformComponent},
  {path: 'layout14', component: Layout14Component},
  {path: 'layout14reactive', component: Layout14reactiveformComponent},

  { path: 'layout15', component: Layout15Component },
  { path: 'layout16', component: Layout16Component },
  {path: 'code-generator', component: CodeGeneratorComponent},
  {path: 'generator/form', component: CodeGeneratorOutputComponent},
  {
    path: AUTH_CALLBACK_PATH, canActivate: [authGuard],
    loadChildren: () => import('./core/auth-callback/auth-callback.module').then(m => m.AuthCallbackModule)
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
