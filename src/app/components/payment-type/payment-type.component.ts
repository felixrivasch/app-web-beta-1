import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MenuItem, MessageService } from 'primeng/api';
import { FormaPagoMovimientoCaja, TipoTarjeta } from 'src/app/enum/cash-register';
import { PaymentType } from 'src/app/model/payment-type';
import { PaymentTypeService } from 'src/app/service/payment-type.service';
import { MessageValidators } from 'src/app/validator/message-validators';
import { CustomValidators } from 'src/app/validator/sync/custom-validators';
import { Constants } from '../utilities/shared/constants';

@Component({
    selector: 'app-payment-type',
    templateUrl: './payment-type.component.html',
    styleUrls: ['./payment-type.component.scss']
})
export class PaymentTypeComponent implements OnInit {

    formRegister: FormGroup;
    formSearch: FormGroup;
    paymentTypes: PaymentType[] = [];
    formPays = Object.keys(FormaPagoMovimientoCaja).map(key => ({ value: key, label: FormaPagoMovimientoCaja[key] }));
    cardTypes = Object.keys(TipoTarjeta).map(key => ({ value: key, label: TipoTarjeta[key] }));
    paymentType: PaymentType;
    items: MenuItem[];
    dialog = false;
    hideName = true;
    hideCardType = true;
    hideVoucher = true;
    constructor(private readonly fb: FormBuilder, private readonly messageService: MessageService,
                private readonly paymentTypeService: PaymentTypeService) {
        this.getItemTitle();
        this.buildFormSearch()
    }

    ngOnInit(): void {
        this.getItemTitle();
    }
    buildFormRegister() {
        this.formRegister = this.fb.group({
            methodPayment: [{value:FormaPagoMovimientoCaja.EFECTIVO, label:FormaPagoMovimientoCaja.EFECTIVO}, [ Validators.required]],
            name: [ null, []],
            cardType: [null, []],
            voucher: [null, []]
        });
        this.onChangeFormPay();
    }
    get name() {
        return this.formRegister.get('name');
    }
    get cardType() {
        return this.formRegister.get('cardType');
    }
    get voucher() {
        return this.formRegister.get('voucher');
    }
    onChangeFormPay() {
        this.formRegister.get('methodPayment').valueChanges.subscribe({
            next: (methodPayment: {value: string, label: string}) => {
                this.hideName = true;
                this.hideCardType = true;
                if (!methodPayment) return;
                switch (methodPayment.value) {
                    case FormaPagoMovimientoCaja.TRANSFERENCIA:
                        this.hideName = false;
                        this.hideVoucher = false;
                        this.name.setValidators([Validators.required])
                        this.voucher.setValidators([Validators.required]);
                        break;
                    case FormaPagoMovimientoCaja.TARJETA:
                        this.hideCardType = false
                        this.cardType.setValidators([Validators.required])
                        break;
                    case FormaPagoMovimientoCaja.YAPE:
                        this.hideVoucher = false
                        this.voucher.setValidators([Validators.required]);
                        break;
                    case FormaPagoMovimientoCaja.PLIN:
                        this.hideVoucher = false
                        this.voucher.setValidators([Validators.required]);
                        break;
                    default:
                        break;
                }
            }
        })
    }
    isValidField(form: FormGroup, field: string | number) {
        return  MessageValidators.show(form, field);
    }

    getFieldMessageError(form: FormGroup, field: string | number): string | null {
        return MessageValidators.message(form, field);
    }
    get isInvalidForm(): boolean {
        if (this.formRegister.invalid) {
            this.formRegister.markAllAsTouched();
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.')
        }
        return this.formRegister.invalid;
    }

    get isPristineForm(): boolean {
        if (this.formRegister.pristine) {
            this.showMsg('info', 'Por favor, edite al menos un campo.')
        }
        return this.formRegister.pristine;
    }
    buildFormSearch() {
        this.formSearch = this.fb.group({
            name: ['', [ Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(100) ]],
            code: [ true, [Validators.required]]
        });
    }
    getItemTitle(){
        this.items = [
            {label: 'Métodos de Pago', icon: 'pi pi-fw pi-box'},
        ];
    }
    hideDialog() {

    }
    open() {
        this.buildFormRegister();
        this.dialog = true
    }
    get formToModel(): PaymentType {
        this.paymentType = {}
        this.paymentType.methodPayment = this.formRegister.value.methodPayment.value;
        this.paymentType.name = this.formRegister.value.name;
        this.paymentType.cardType = this.formRegister.value.cardType.value;
        this.paymentType.imageUrl = this.formRegister.value.voucher;
        return this.paymentType;
    }
    save() {
        if (this.isInvalidForm) return;
        if (this.isPristineForm) return;
        this.paymentTypeService.save(this.formToModel).subscribe({
            next: (paymentType) => {
                console.log(paymentType);
                this.showMsg('success', 'Se registró correctamente')
            },
            error: (error)=> {
                const errorMessage =
                error.error.message !== undefined
                    ? error.error.message
                    : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        })
    }

    showMsg(type: 'success' | 'info' | 'warn' | 'error', msg: string) {
        this.messageService.add({ key: 'tstPaymentType', severity: type, summary: 'Tipos de Pago', detail: msg });
    }

}
