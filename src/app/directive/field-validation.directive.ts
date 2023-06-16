import { Directive, EventEmitter, ElementRef, Input, Output } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';

@Directive({
  selector: '[appFieldValidation]'
})
export class FieldValidationDirective {

  private htmlElement?: ElementRef<HTMLElement>;

  @Input() set control(control: AbstractControl) {
    this.validateAndShowErrors(control);
  }
  @Input() set inputValue(value: string) {
    this.validateInputString(value);
  }
  @Output() outputValue: EventEmitter<string> = new EventEmitter();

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

  validateInputString(value: string) {
    if(!this.htmlElement) return;
    if (value.trim() == '') {
      // this.htmlElement.nativeElement.textContent = `${value.trim()}`;
      this.outputValue.emit(value.trim());
    } else {
      this.outputValue.emit(value);
    }
  }
}
