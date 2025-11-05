import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {FontAwesomeModule}from'@fortawesome/angular-fontawesome';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { HttpClientModule } from '@angular/common/http';
import { SharedModule } from './shared/shared.module';
import { CoreModule } from './core/core.module';
import { FeatureModule } from './feature/feature.module';
import { DragDropModule } from '@angular/cdk/drag-drop';
 import { HeaderModule } from "./feature/header/header.module";
 



@NgModule({
  declarations: [
    AppComponent,
    
   ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FontAwesomeModule,
    HttpClientModule,
    SharedModule,
    FeatureModule,
    CoreModule,
    FormsModule,
    CommonModule,
    ReactiveFormsModule,
    StoreModule.forRoot({}, {}),
    DragDropModule,
     HeaderModule
],
  exports: [],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
