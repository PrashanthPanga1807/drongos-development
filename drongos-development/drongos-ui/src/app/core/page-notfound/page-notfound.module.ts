import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PageNotfoundRoutingModule } from './page-notfound-routing.module';
import { PageNotfoundComponent } from './page-notfound.component';


@NgModule({
  declarations: [
    PageNotfoundComponent
  ],
  imports: [
    CommonModule,
    PageNotfoundRoutingModule
  ]
})
export class PageNotfoundModule { }
