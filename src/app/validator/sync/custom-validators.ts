import { AbstractControl, ValidationErrors } from "@angular/forms";

export class CustomValidators {

    static ruc(control: AbstractControl): ValidationErrors | null {
        const isValidStart = control.value.startsWith(20) || control.value.startsWith(10);
        if(!isValidStart) {
            return {
                ruc: 'Should start with 10 or 20'
            }
        }
        else if (control.value.length !== 11) {
            return {
                rucLength: 'Should have 11 digits'
            }
        }
        return null;
    }

    static whiteSpaces(control: AbstractControl): ValidationErrors | null {
        const valueString = String(control.value);
        if (valueString != valueString.trimStart()) {
            return {
                startWhiteSpace: 'Not enable start blank'
            }
        } 
        else if (valueString != valueString.trimEnd()) {
            return {
                endWhiteSpace: 'Not enable start blank'
            }
        }
        return null;
    }

    static phone(control: AbstractControl): ValidationErrors | null {
        const valueString = String(control.value);
        if (!valueString.startsWith('9')) {
            return {
                phoneStart: 'Should start with 9'
            }
        } 
        else if (valueString.length != 9) {
            return {
                phoneLength: 'Should have 9 digits'
            }
        }
        return null;
    }

    static email(control: AbstractControl): ValidationErrors | null {
        const email: string = control.value;
        const regExp: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
        if (email && !regExp.test(email)) {
            return {
                invalidEmail: true
            }
        }
        return null;
    }

    static number(control: AbstractControl): ValidationErrors | null {
        const number: string = String(control.value);
        const regExp: RegExp = /^[0-9]\d*$/;
        if (number != number.replace(' ', '')) {
            return {
                numberWithWhiteSpace: true
            }
        }
        else if (number && !regExp.test(number)) {
            return {
                invalidNumber: true
            }
        }
        return null;
    }

    static dni(control: AbstractControl): ValidationErrors | null {
        const valueString = String(control.value);
        if (valueString.length != 8) {
            return {
                dniLength: 'Should have 8 digits'
            }
        }
        return null;
    }
}
