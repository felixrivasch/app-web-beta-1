import { Injectable } from '@angular/core';
import { MessageValidators } from './message-validators';
import { FormGroup } from '@angular/forms';

@Injectable({
    providedIn: 'root'
})
export class MessageValidatorService {

    constructor(private readonly form: FormGroup) { }

    isValidField(field: string | number) {
        return MessageValidators.show(this.form, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.form, field);
    }
}
