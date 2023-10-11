import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FieldValidationDirective } from './field-validation.directive';

const DIRECTIVES = [
  FieldValidationDirective
]

@NgModule({
  declarations: [
    ...DIRECTIVES
  ],
  imports: [
    CommonModule
  ],
  exports: [
    ...DIRECTIVES
  ]
})
export class DirectivesModule { }
