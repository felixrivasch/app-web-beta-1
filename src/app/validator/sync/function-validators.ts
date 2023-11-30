import { AbstractControl, ValidationErrors } from "@angular/forms";

export function stockValidator(currentStock: number) {
    return (control: AbstractControl): ValidationErrors | null => {
        if (control.value == null) return null;

        const stock: number = Number(control.value);
        if (stock > currentStock) {
            return {
                stockExceed: true
            };
        }
        return null;
    };
}
