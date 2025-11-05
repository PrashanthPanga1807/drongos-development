import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccordionContentDirective } from './directives/accordion-content.directive';
import { AccordionItemDirective } from './directives/accordion-item.directive';
import { AccordionDirective } from './directives/accordion.directive';
import { ButtondirectiveDirective } from './directives/buttondirective.directive';
import { DragDropDirective } from './directives/drag-drop.directive';
import { DragmediaDirective } from './directives/dragmedia.directive';
import { GroupButtonDirectiveDirective } from './directives/group-button-directive.directive';
import { ButtonComponent } from './forms/FormElements/button/button.component';
import { CheckboxComponent } from './forms/FormElements/checkbox/checkbox.component';
import { DropdownComponent } from './forms/FormElements/dropdown/dropdown.component';
import { LabelsComponent } from './forms/FormElements/labels/labels.component';
import { RadiobuttonComponent } from './forms/FormElements/radiobutton/radiobutton.component';
import { TextareaComponent } from './forms/FormElements/textarea/textarea.component';
import { TemplateFormComponent } from './forms/templateForms/template-form/template-form.component';
import { layoutsComponent } from './layouts/layouts.component';
import { TypographyComponent } from './typography/typography.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconComponent } from './icon/icon.component';
import { ButtonsComponent } from './buttons/buttons.component';
import { Layout1Component } from './templateForms/layout1/layout1.component';
import { Layout2Component } from './templateForms/layout2/layout2.component';
import { Layout3Component } from './templateForms/layout3/layout3.component';
import { Layout4Component } from './templateForms/layout4/layout4.component';
import { Layout5Component } from './templateForms/layout5/layout5.component';
import { Layout6Component } from './templateForms/layout6/layout6.component';
import { Layout7Component } from './templateForms/layout7/layout7.component';
import { Layout8Component } from './templateForms/layout8/layout8.component';
import { Layout9Component } from './templateForms/layout9/layout9.component';
import { Layout10Component } from './templateForms/layout10/layout10.component';
import { Layout11Component } from './templateForms/layout11/layout11.component';
import { Layout12Component } from './templateForms/layout12/layout12.component';
import { RangeComponent } from './forms/FormElements/range/range.component';
import { DateComponent } from './forms/FormElements/date/date.component';
import { EmailComponent } from './forms/FormElements/email/email.component';
import { PasswordComponent } from './forms/FormElements/password/password.component';
import { NumberInputComponent } from './forms/FormElements/number-input/number-input.component';
import { InputComponent } from './forms/FormElements/input/input.component';
import { Layout13Component } from './templateForms/layout13/layout13.component';
import { Layout13reactiveformComponent } from './templateForms/layout13reactiveform/layout13reactiveform.component';
import { Layout14Component } from './templateForms/layout14/layout14.component';
import { Layout14reactiveformComponent } from './templateForms/layout14reactiveform/layout14reactiveform.component';
   import { Layout15Component } from './templateForms/layout15/layout15.component';
import { Layout16Component } from './templateForms/layout16/layout16.component';
import { CodeGeneratorComponent } from './CodeGenerator/code-generator/code-generator.component';
import { CodeGeneratorOutputModule } from './output/code-generator-output/code-generator-output.module';
import { HoverEffectDirective } from './directives/hover-effect.directive';
import { AngularMaterial1ReactiveComponent } from './templateForms/angular-material/angular-material1-reactive/angular-material1-reactive.component';
import { AngularMaterial1TdfComponent } from './templateForms/angular-material/angular-material1-tdf/angular-material1-tdf.component';


@NgModule({
  declarations: [
    AccordionContentDirective,
    AccordionItemDirective,
    AccordionDirective,
    ButtondirectiveDirective,
    DragDropDirective,
    DragmediaDirective,
    GroupButtonDirectiveDirective,
    HoverEffectDirective,
    ButtonComponent,
    CheckboxComponent,
    DropdownComponent,
    LabelsComponent,
    RadiobuttonComponent,
    TextareaComponent,
    TemplateFormComponent,
    IconComponent,
    layoutsComponent,
    TypographyComponent,
    ButtonsComponent,
    Layout1Component,
    Layout2Component,
    Layout3Component,
    Layout4Component,
    Layout5Component,
    Layout6Component,
    Layout7Component,
    Layout8Component,
    Layout9Component,
    Layout10Component,
    Layout11Component,
    Layout12Component,
    RangeComponent,
    DateComponent,
    EmailComponent,
    PasswordComponent,
    NumberInputComponent,
    InputComponent,
    Layout15Component,
    Layout16Component,
    Layout13Component,
    Layout13reactiveformComponent,
    Layout14Component,
    Layout14reactiveformComponent,
    CodeGeneratorComponent,
    AngularMaterial1ReactiveComponent,
    AngularMaterial1TdfComponent
  ],
  imports: [
    FontAwesomeModule,
    CommonModule,
    FormsModule,    
    ReactiveFormsModule,
    CodeGeneratorOutputModule
  ],
  exports: [
    IconComponent,
    ButtonsComponent,
    ButtondirectiveDirective,
    AccordionDirective,
    AccordionContentDirective,
    AccordionItemDirective,
    GroupButtonDirectiveDirective,
    DragDropDirective,
    DragmediaDirective,
    HoverEffectDirective,
    ButtonComponent,
    CheckboxComponent,
    DropdownComponent,
    LabelsComponent,
    RadiobuttonComponent,
    TextareaComponent,
    CodeGeneratorOutputModule
  ],
})
export class SharedModule { }
