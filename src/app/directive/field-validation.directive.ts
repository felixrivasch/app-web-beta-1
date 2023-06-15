import { Directive, ElementRef, Input } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';

@Directive({
  selector: '[appFieldValidation]'
})
export class FieldValidationDirective {

  private htmlElement?: ElementRef<HTMLElement>;

  @Input() set control(control: AbstractControl) {
    this.validateAndShowErrors(control);
  }
  constructor(private readonly element: ElementRef<HTMLElement>) {
    this.htmlElement = element;
  }

  validateAndShowErrors(control: AbstractControl) {
    if(!this.htmlElement) return;
    if (control.errors) {
      // if (control.dirty && control.errors) {
      this.htmlElement.nativeElement.hidden = false;
      if (control.errors['required']) {
        this.htmlElement.nativeElement.innerHTML = `Por favor, ingrese un ${Object.keys(control)[1]} válido`;
      } else {
        this.htmlElement.nativeElement.hidden = true;
      }
    }
  }
}
