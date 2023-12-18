import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { LazyLoadEvent, MenuItem, MessageService } from 'primeng/api';
import { FormaPagoMovimientoCaja, TipoMovimientoCaja, TipoTarjeta } from 'src/app/enum/cash-register';
import { PaymentType } from 'src/app/model/payment-type';
import { PaymentTypeService } from 'src/app/service/payment-type.service';
import { MessageValidators } from 'src/app/validator/message-validators';
import { CustomValidators } from 'src/app/validator/sync/custom-validators';
import { Subscription } from 'rxjs';
import {Table, TableLazyLoadEvent} from 'primeng/table';
import {Constants} from "../../utilities/constants";

@Component({
    selector: 'app-payment-type',
    templateUrl: './payment-type.component.html',
    styleUrls: ['./payment-type.component.scss']
})
export class PaymentTypeComponent implements OnInit {

    formRegister: FormGroup;
    formSearch: FormGroup;
    cols: any[];
    perPage = 10;
    totalRecords: number;
    lazyLoadEvent: TableLazyLoadEvent;
    paymentTypes: PaymentType[] = [];
    formPays = Object.keys(FormaPagoMovimientoCaja).map(key => ({ value: key, label: FormaPagoMovimientoCaja[key] }));
    cardTypes = Object.keys(TipoTarjeta).map(key => ({ value: key, label: TipoTarjeta[key] }));
    movementTypes = Object.keys(TipoMovimientoCaja).map(key => ({ value: key, label: TipoMovimientoCaja[key] }));

    paymentType: PaymentType;
    items: MenuItem[];
    dialog = false;
    showName = false;
    showCardType = false;
    showLogo = false;
    subscription: Subscription;
    @ViewChild('dt1') pTable: Table;
    constructor(private readonly fb: FormBuilder, private readonly messageService: MessageService,
                private readonly paymentTypeService: PaymentTypeService) {
        this.getItemTitle();
        this.buildFormSearch()
    }

    ngOnInit(): void {
        this.getItemTitle();
        this.buildColsTable();
    }

    buildColsTable() {
        this.cols = [
            { field: 'actions', header: '', width: '5rem', minWidth: '5rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '20rem', minWidth: '10rem' },
            { field: 'methodPayment', header: 'Método de Pago', width: '7rem', minWidth: '15rem' },
            { field: 'cardType', header: 'Tipo de Tarjeta', width: '11rem', minWidth: '10rem' },
            { field: 'name', header: 'Nombre', width: '11rem', minWidth: '10rem' },
            { field: 'movementType', header: 'Tipo Movimiento', width: '28rem', minWidth: '13rem' },
            { field: 'actions', header: '', width: '10rem', minWidth: '9rem' }
        ];
    }

    loadLazy(event: TableLazyLoadEvent) {
        let params = [];
        this.lazyLoadEvent = event;
        this.perPage = event.rows;
        const pageNumber = event.first / this.perPage;

        params.push(`pageNumber=${pageNumber}`);
        params.push(`perPage=${this.perPage}`);

        if (event.sortField) {
            params.push(`sortField=${event.sortField}`);
            params.push(`sortOrder=${event.sortOrder}`);
        } else{
            params.push(`sortOrder=${-1}`);
            params.push(`sortField=createdAt`);
        }
        // if (this.sucursal !== undefined) {
        //     params.push(`sucursal_id=${this.sucursal.id}`);
        // }

        // params = params.concat(this.filterParams);

        this.paymentTypeService.findPage(params.join('&')).subscribe(data => {
                this.paymentTypes = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error => {
                this.paymentTypes = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                console.log(errorMessage);
            });
    }
    refreshTable() {
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }
    edit(paymentType: PaymentType) {

    }
    delete(paymentType: PaymentType){

    }
    buildFormRegister() {
        this.formRegister = this.fb.group({
            methodPayment: [{value:FormaPagoMovimientoCaja.EFECTIVO, label:FormaPagoMovimientoCaja.EFECTIVO}, [ Validators.required]],
            movementType: [{value:TipoMovimientoCaja.INGRESO, label:TipoMovimientoCaja.INGRESO}, [Validators.required]],
            name: [ null, []],
            cardType: [null, []],
            logo: [null, []]
        });
        this.onChangeFormPay();
    }
    clearValidators() {
        if(this.formRegister.get('name')) {
            this.formRegister.get('name').clearValidators();
            this.formRegister.get('name').updateValueAndValidity();
        }
        if(this.formRegister.get('cardType')) {
            this.formRegister.get('cardType').clearValidators();
            this.formRegister.get('cardType').updateValueAndValidity();
        }
        if (this.formRegister.get('logo')) {
            this.formRegister.get('logo').clearValidators();
            this.formRegister.get('logo').updateValueAndValidity();

        }
    }
    onChangeFormPay() {
        if (!this.formRegister) return;
        this.subscription = this.formRegister.get('methodPayment').valueChanges.subscribe({
            next: (methodPayment: {value: string, label: string}) => {
                this.clearValidators();
                this.showName = false;
                this.showCardType = false;
                this.showLogo = false;
                if (!methodPayment) return;
                switch (methodPayment.value) {
                    case FormaPagoMovimientoCaja.TRANSFERENCIA:
                        this.showName = true;
                        this.showLogo = true;
                        this.formRegister.get('name').addValidators(Validators.required);
                        this.formRegister.get('logo').addValidators(Validators.required);
                        this.formRegister.get('logo').updateValueAndValidity();
                        break;
                    case FormaPagoMovimientoCaja.TARJETA:
                        this.showCardType = true
                        this.formRegister.get('cardType').addValidators(Validators.required);
                        this.formRegister.get('cardType').updateValueAndValidity();
                        break;
                    case FormaPagoMovimientoCaja.YAPE:
                        this.showLogo = true
                        this.formRegister.get('logo').addValidators(Validators.required);
                        this.formRegister.get('logo').updateValueAndValidity();
                        break;
                    case FormaPagoMovimientoCaja.PLIN:
                        this.showLogo = true
                        this.formRegister.get('logo').addValidators(Validators.required);
                        this.formRegister.get('logo').updateValueAndValidity();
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
        this.subscription.unsubscribe();
        this.showName = false;
        this.showCardType = false;
        this.showLogo = false;
        this.dialog = false;
    }
    open() {
        this.dialog = true
        this.buildFormRegister();
    }
    get formToModel(): PaymentType {
        this.paymentType = {}
        this.paymentType.methodPayment = this.formRegister.value.methodPayment?.value;
        this.paymentType.movementType = this.formRegister.value.movementType.value;
        this.paymentType.name = this.formRegister.value.name;
        this.paymentType.cardType = this.formRegister.value.cardType?.value;
        this.paymentType.imageUrl = this.formRegister.value.logo;
        return this.paymentType;
    }
    save() {
        if (this.isInvalidForm) return;
        // if (this.isPristineForm) return;
        this.paymentTypeService.save(this.formToModel).subscribe({
            next: (paymentType) => {
                this.showMsg('success', 'Se registró correctamente')
                this.hideDialog();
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

    exportExcel() {

    }

    showMsg(type: 'success' | 'info' | 'warn' | 'error', msg: string) {
        this.messageService.add({ key: 'tstPaymentType', severity: type, summary: 'Tipos de Pago', detail: msg });
    }

}
