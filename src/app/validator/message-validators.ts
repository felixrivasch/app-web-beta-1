import { FormGroup } from "@angular/forms";

export class MessageValidators {

    static show(form: FormGroup, field: string | number): boolean {
        return  form.controls[field]?.errors &&
                form.controls[field]?.touched;
    }

    static message(form: FormGroup, controlName: string | number, message?:string): string | null {
        if (!form.controls[controlName]) return null;
        const errors = form.controls[controlName].errors || {};
        for (const key of Object.keys(errors)) {
            switch(key) {
                case 'required':
                    return message || '*Campo requerido';
                case 'startWhiteSpace':
                    return message || `*El campo no puede iniciar con espacios`;
                case 'endWhiteSpace':
                    return message || `*El campo no puede terminar con espacios`;
                case 'ruc':
                    return message || `*El Ruc debe inicar con 10 o 20`;
                case 'rucLength':
                    return message || `*El Ruc debe contener 11 dígitos`;
                case 'phoneLength':
                    return message || `*El celular debe tener 9 dígitos`;
                case 'phoneStart':
                    return message || `*El número de celular debe inicar con 9`;
                case 'minlength':
                    return message || `*Mínimo ${ errors['minlength'].requiredLength } caracteres`;
                case 'maxlength':
                    return message || `*Máximo ${ errors['maxlength'].requiredLength } caracteres`;
                case 'max':
                    return message || `*El valor máximo permitido es ${ errors['max'].max }`;
                case 'min':
                    return message || `*El valor mínimo permitido es ${ errors['min'].min }`;
                case 'email':
                    return message || `*Ingrese un email válido`;
                case 'invalidEmail':
                    return message || `*El email no es válido`;
                case 'invalidDate':
                    return message || `*Formato de fecha inválido`;
                case 'invalidNumber':
                    return message || `*El campo solo admite números`;
                case 'invalidDecimalNumber':
                    return message || `*El campo solo admite números con 2 decimales`;
                case 'numberWithWhiteSpace':
                    return message || `*El campo no admite espacios en blanco`;
                case 'rucNotEnabled':
                    return message || `*El ruc ya ha sido tomado`;
                case 'dniLength':
                    return message || `*El DNI debe tener 8 dígitos`;
                case 'documentNumberLength':
                    return message || `El ${errors['documentNumberLength'].documentType} debería tener ${errors['documentNumberLength'].requiredLength} dígitos`;
                case 'invalidAlphaNumeric':
                    return message || `El campo solo admite caracteres alfanuméricos`;
                case 'installement':
                    const remainder: number = errors['installement'].remainder;
                    return message || remainder > 0 ? `Sobran S/ ${remainder.toFixed(2)}` : `Faltan S/ ${(remainder * - 1).toFixed(2)}`
                case 'passwordError':
                    return message || `Las constraseñas no coindicen`;
                case 'stock':
                    const currentStock: number = errors['stock'].currentStock;
                    return message || `Máx. stock: ${currentStock}`;
                case 'factor':
                    const unitPurchase: boolean = errors['factor'].unitPurchase;
                    const unitSale: boolean = errors['factor'].unitSale;
                    return message || `*Seleccione: ${unitPurchase ? 'Unidad de compra' : ''} ${unitSale ? 'Unidad de venta' : ''}`;
                default :
                    return null;
            }
        }
        return null;
    }
}
