import { AbstractControl, FormArray, FormGroup, ValidationErrors, ValidatorFn } from "@angular/forms";

export class CustomValidators {

    static ruc(control: AbstractControl): ValidationErrors | null {
        const isValidStart = control.value.startsWith(20) || control.value.startsWith(10);
        if (!isValidStart) {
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
        if(control.value == null) return null;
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

    static date(control: AbstractControl): ValidationErrors | null {
        const date: string = control.value;
        const regExp: RegExp = /^(0?[1-9]|[12][0-9]|3[01])\/(0?[1-9]|1[0-2])\/(\d{4})$/;
        if (date && !regExp.test(date)) {
            return {
                invalidDate: true
            }
        }
        return null;
    }

    static number(control: AbstractControl): ValidationErrors | null {
        if(control.value == null) return null;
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

    static decimalNumber(control: AbstractControl): ValidationErrors | null {
        if(control.value == null) return null;
        const number: string = String(control.value);
        const regExp: RegExp = /^[0-9]+(\.[0-9]{1,2})?$/;

        if (number && !regExp.test(number)) {
            return {
                invalidDecimalNumber: true
            }
        }
        return null;
    }

    // static stock(control: AbstractControl, currentStock_: number): ValidationErrors | null {
    //     if(control.value == null) return null;
    //     const currentStock = 100;
    //     const stock: number = Number(control.value);
    //     if (stock > currentStock) {
    //         return {
    //             stockExceed: true
    //         }
    //     }
    //     return null;
    // }

    static dni(control: AbstractControl): ValidationErrors | null {
        const valueString = String(control.value);
        if (valueString.length != 8) {
            return {
                dniLength: 'Should have 8 digits'
            }
        }
        return null;
    }

    static alphaNumeric(control: AbstractControl): ValidationErrors | null {
        const code = control.value;
        const regExp: RegExp = /^[0-9a-zA-Z]+$/;
        if (code && !regExp.test(code)) {
            return {
                invalidAlphaNumeric: true
            }
        }
        return null;
    }

    // static documentNumber(documentType: string, documentNumber: string): ValidatorFn {
    //     return (formGroup: AbstractControl): ValidationErrors | null => {
    //         console.log('formGroup: ', formGroup);

    //         let documentType = formGroup.get('documentType').value;
    //         // const documentTypeLength = documentType.length;
    //         let documentTypeLength: number = 8;
    //         if (documentType.id === 1) {
    //             documentTypeLength = 8
    //         } 
    //         else if(documentType.id === 2) {
    //             documentTypeLength = 12
    //         }
    //         else if(documentType.id === 3) {
    //             documentTypeLength = 11
    //         }

    //         let documentNumber = formGroup.get('documentNumber').value;
    //         let documentNumberLength = documentNumber.length;
    //         if (documentNumberLength != documentTypeLength) {
    //             formGroup.get('documentNumber').value.setErrors({
    //                 documentNumberLength: {
    //                     actualLength: documentNumberLength,
    //                     requiredLength: documentTypeLength,
    //                     documentType: documentType.name
    //                 }
    //             })
    //             return {
    //                 documentNumberLength: {
    //                     actualLength: documentNumberLength,
    //                     requiredLength: documentTypeLength,
    //                     documentType: documentType.name
    //                 }
    //             }
    //         }
    //         return null;
    //     }
    // }

    static documentNumber(formGroup: FormGroup): ValidationErrors | null {
        let documentType = formGroup.get('documentType');
        let documentNumber = formGroup.get('documentNumber');

        if(documentNumber.value == null) return null;
        const number: string = String(documentNumber.value);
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

        let errors = (documentType: AbstractControl, documentNumber: AbstractControl) => {
            return {
                documentNumberLength: {
                    actualLength: documentNumber.value.length,
                    requiredLength: documentType.value.amountDigit,
                    documentType: documentType.value.name
                }
            }
        }

        if (!documentType.value) {
            // documentNumber.setErrors(null);
            return null;
        }
        if (!documentNumber.value) {
            // documentNumber.setErrors(null);
            return null;
        }
        if (documentNumber.value.length != documentType.value.amountDigit) {
            documentNumber.setErrors(errors(documentType, documentNumber));
            return errors(documentType, documentNumber);
        } else {
            documentNumber.setErrors(null);
            return null;
        }
    }

    static installement(formGroup: FormGroup): ValidationErrors | null {
        const totalPayment = formGroup.get('totalPayment').value;
        const installementNumbers = formGroup.get('installementNumbers').value;
        let installementsFormArray = formGroup.get('installments') as FormArray;
        let installementsTotal = 0;

        for (let index = 0; index < installementNumbers; index++) {
            let group = installementsFormArray.controls[index];
            if (!group) {
                return null;
            }
            installementsTotal = installementsTotal + Number(group.get('amount').value);
        }
        const substract = Math.abs(totalPayment - installementsTotal);
        if (substract >= 0.000001) {
            let errors = () => {
                return {
                    installement: {
                        invalid: true,
                        remainder: installementsTotal - totalPayment
                    }
                }
            }
            for (let index = 0; index < installementNumbers; index++) {
                let arrayItem = installementsFormArray.controls[index];
                installementsFormArray.setErrors(errors());
                arrayItem.get('amount').setErrors(errors(), {emitEvent: true});
            }
            return errors();
        } else {
            for (let index = 0; index < installementNumbers; index++) {
                let arrayItem = installementsFormArray.controls[index];
                installementsFormArray.setErrors(null);
                arrayItem.get('amount').setErrors(null, {emitEvent: true});
            }
        }
        installementsFormArray.setErrors(null);
        return null;
    }

    static password(formGroup: FormGroup): ValidationErrors | null {
        let newPassword = formGroup.get('newPassword');
        let confirmPassword = formGroup.get('confirmPassword');

        let errors = () => {
            return {
                passwordError: {
                    differentPasswords: true,
                }
            }
        }

        if (!newPassword.value) {
            return null;
        }
        if (!confirmPassword.value) {
            return null;
        }
        if (newPassword.value != confirmPassword.value) {
            newPassword.setErrors(errors());
            confirmPassword.setErrors(errors());
            return errors();
        } else {
            newPassword.setErrors(null);
            confirmPassword.setErrors(null);
            return null;
        }
    }

    static stock(formGroup: FormGroup): ValidationErrors | null {
        let currentStock = formGroup.get('product')?.value?.stock;
        let quantity = formGroup.get('quantity');

        if(quantity.value == "" || quantity.value == null) {
            return {
                required: true
            }
        };

        const number: string = String(quantity.value);

        const regExpNumber: RegExp = /^[0-9]\d*$/;
        if (number != number.replace(' ', '')) {
            return {
                numberWithWhiteSpace: true
            }
        }
        if (number && !regExpNumber.test(number)) {
            return {
                invalidNumber: true
            }
        }

        if (currentStock == null) {
            quantity.setErrors(null);
            return null;
        }
        let errors = () => {
            return {
                stock: {
                    stockExceed: true,
                    currentStock: currentStock,
                }
            }
        }
        if (currentStock < quantity.value) {
            quantity.setErrors(errors());
            return errors();
        } else {
            quantity.setErrors(null);
            return null;
        }
    }

    static factor(formGroup: FormGroup): ValidationErrors | null {
        let factor = formGroup.get('factor');
        let unitPurchase = formGroup.get('unitPurchase');
        let unitSale = formGroup.get('unitSale');
        
        let errorsUnitPurchase = () => {
            return {
                factor: {
                    unitPurchase: true
                }
            }
        };

        let errorsUnitSale = () => {
            return {
                factor: {
                    unitSale: true
                }
            }
        };

        if(unitPurchase.value == null) {
            factor.setErrors(errorsUnitPurchase());
            return errorsUnitPurchase();
        };

        if(unitSale.value == null) {
            factor.setErrors(errorsUnitSale());
            return errorsUnitSale();
        };

        if (factor == null) {
            factor.setErrors(null);
            return null;
        }
        return null;
    }

    static validateProducPrice(control: AbstractControl): ValidationErrors | null {
        if (!control.value) {
            return null;
        }    
        if (control.value.utility === '') {
            return {utility: true};
        }
        if (control.value.utility === '0') {
            return null;
        }
        if (!control.value.salePrice) {
            return {salePrice: true};
        }
        if (!control.value.wholesaleUnit) {
          return {wholesaleUnit: true};
        }
        return null;
    };
}
