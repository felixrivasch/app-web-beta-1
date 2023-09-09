import { FormGroup } from "@angular/forms";
import { log } from "console";

export class MessageValidators {

    static show(form: FormGroup, field: string | number): boolean {
        return  form.controls[field].errors &&
                form.controls[field].touched;
    }

    static message(form: FormGroup, controlName: string | number): string | null {
        if (!form.controls[controlName]) return null;
        const errors = form.controls[controlName].errors || {};
        for (const key of Object.keys(errors)) {
            switch(key) {
                case 'required':
                    return '*Este campo es requerido';
                case 'startWhiteSpace':
                    return `*El campo no puede iniciar con espacios`;
                case 'endWhiteSpace':
                    return `*El campo no puede terminar con espacios`;
                case 'ruc':
                    return `*El Ruc debe inicar con 10 o 20`;
                case 'rucLength':
                    return `*El Ruc debe contener 11 dígitos`;
                case 'phoneLength':
                    return `*El celular debe tener 9 dígitos`;
                case 'phoneStart':
                    return `*El número de celular debe inicar con 9`;
                case 'minlength':
                    return `*Mínimo ${ errors['minlength'].requiredLength } caracteres`;
                case 'maxlength':
                    return `*Máximo ${ errors['maxlength'].requiredLength } caracteres`;
                case 'max':
                    return `*El valor máximo permitido es ${ errors['max'].max }`;
                case 'min':
                    return `*El valor mínimo permitido es ${ errors['min'].min }`;
                case 'email':
                    return `*Ingrese un email válido`;
                case 'invalidEmail':
                    return `*El email no es válido`;
                case 'invalidDate':
                    return `*Formato de fecha inválido`;
                case 'invalidNumber':
                    return `*El campo solo admite números`;
                case 'numberWithWhiteSpace':
                    return `*El campo no admite espacios en blanco`;
                case 'rucNotEnabled':
                    return `*El ruc ya ha sido tomado`;
                case 'dniLength':
                    return `*El DNI debe tener 8 dígitos`;
                case 'documentNumberLength':
                    return `El ${errors['documentNumberLength'].documentType} debería tener ${errors['documentNumberLength'].requiredLength} dígitos`;
                case 'invalidAlphaNumeric':
                    return `El campo solo admite caracteres alfanuméricos`;
                case 'installement':
                    const remainder: number = errors['installement'].remainder;
                    return remainder > 0 ? `Sobran S/ ${remainder.toFixed(2)}` : `Faltan S/ ${(remainder * - 1).toFixed(2)}`
                default :
                    return null;
            }
        }
        return null;
    }
}
