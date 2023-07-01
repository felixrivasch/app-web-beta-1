import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MessageService} from "primeng/api";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Table} from "primeng/table";
import {CustomValidators} from "../../validator/sync/custom-validators";
import {Constants} from "../utilities/shared/constants";
import {findIndexById} from "../utilities/shared/function";
import {MessageValidators} from "../../validator/message-validators";
import {VoucherConfiguration} from "../../model/voucher-configuration";
import {VoucherType} from "../../model/voucher-type";
import {VoucherConfigurationService} from "../../service/voucher-configuration.service";
import {VoucherTypeService} from "../../service/voucher-type.service";

@Component({
  selector: 'app-voucher-configuration',
  templateUrl: './voucher-configuration.component.html',
  styleUrls: ['./voucher-configuration.component.scss']
})
export class VoucherConfigurationComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: LazyLoadEvent;
    cols: any[];
    dialog: boolean;
    vouchers: VoucherConfiguration[] = [];
    voucher: VoucherConfiguration;
    vouchersType: VoucherType[] = [];
    modelForm: FormGroup;
    filterGlobal: string;
    document: string;
    @ViewChild('dt1') pTable: Table;
    constructor(private readonly voucherTypeService: VoucherTypeService, private readonly messageService: MessageService,
                private readonly confirmationService: ConfirmationService, public fb: FormBuilder,
                private readonly voucherConfigurationService: VoucherConfigurationService) {
        this.buildColsTable();
    }

    ngOnInit(): void {
        this.loadVoucherType();
    }

    loadVoucherType() {
        this.voucherTypeService.findAll().subscribe((data: any[]) => {
            this.vouchersType = data;
        });
    }

    buildColsTable() {
        this.cols = [
            { field: 'createdAt', header: 'Fecha registro', width: '20rem', minWidth: '10rem' },
            { field: 'serialNumber', header: 'Numero de serie', width: '7rem', minWidth: '15rem' },
            { field: 'voucherCorrelative', header: 'Correlativo', width: '11rem', minWidth: '15rem' },
            { field: 'voucherType', header: 'Tipo comprobante', width: '17rem', minWidth: '15rem' },
            { field: 'sucursal', header: 'Sucursal', width: '28rem', minWidth: '13rem' },
            { field: 'actions', header: '', width: '10rem', minWidth: '9rem' }
        ];
    }

    builderForm() {
        this.modelForm = this.fb.group({
            serialNumber: ['', [ CustomValidators.whiteSpaces, Validators.maxLength(100)]],
            voucherCorrelative: [ null, [ CustomValidators.whiteSpaces, Validators.maxLength(100)]],
            voucherType: [ null, [ Validators.required]],
            sucursal: [ null, [Validators.required]],
        });
    }

    formToModel(): void {
        this.voucher.serialNumber = this.modelForm.value.serialNumber;
        this.voucher.voucherCorrelative = this.modelForm.value.voucherCorrelative;
        this.voucher.voucherType = this.modelForm.value.voucherType;
        this.voucher.sucursal = this.modelForm.value.sucursal;
    }

    modelToForm(model: VoucherConfiguration): void {
        this.modelForm.patchValue({
            serialNumber: model.serialNumber,
            voucherCorrelative: model.voucherCorrelative,
            voucherType: model.voucherType,
            sucursal: model.sucursal
        });
    }


    loadLazy(event: LazyLoadEvent) {
        const params = [];
        this.lazyLoadEvent = event;
        const pageNumber = event.first / this.perPage;

        params.push(`pageNumber=${pageNumber}`);
        params.push(`perPage=${this.perPage}`);

        if (event.sortOrder) {
            params.push(`sortOrder=${event.sortOrder}`);
        }
        if (event.sortField) {
            params.push(`sortField=${event.sortField}`);
        }
        if (this.filterGlobal !== undefined) {
            params.push(`filterGlobal=${this.filterGlobal}`);
        }
        if (this.document !== undefined) {
            params.push(`documentNumber=${this.document}`);
        }


        this.voucherConfigurationService.findAllPage(params.join('&')).subscribe(data => {
                this.vouchers = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error => {
                this.vouchers = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                console.log(errorMessage);
            });
    }

    open() {
        this.voucher = {};
        this.builderForm();
        this.dialog = true;
    }

    edit(voucherConfiguration: VoucherConfiguration) {
        this.voucher = { ...voucherConfiguration };
        this.builderForm();
        this.modelToForm(voucherConfiguration);
        this.dialog = true;
    }

    hideDialog() {
        this.dialog = false;
    }

    get isInvalidForm(): boolean {
        if (this.modelForm.invalid) {
            this.modelForm.markAllAsTouched();
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.', 'Proveedor');
        }
        return this.modelForm.invalid;
    }

    get isPristineForm(): boolean {
        if (this.modelForm.pristine) {
            this.showMsg('info', 'Por favor, edite al menos un campo.', 'Proveedor');
        }
        return this.modelForm.pristine;
    }

    save() {
        if(this.isInvalidForm) return;
        if(this.isPristineForm) return;
        if (this.modelForm.valid) {
            this.formToModel();
            const voucherId = this.voucher.id;
            this.voucherConfigurationService.save(this.voucher).subscribe( data => {
                if (voucherId) {
                    this.vouchers[findIndexById(data.id, this.vouchers)] = data;
                    this.showMsg('success', 'Registro actualizado', 'Comprobante');
                } else {
                    this.vouchers.push(data);
                    this.showMsg('success', 'Registro creado', 'Comprobante');
                }
                this.dialog = false;
            }, error => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage, 'Comprobante');
                console.log(errorMessage);
            });
            this.vouchers = [...this.vouchers];
            this.voucher = {};
        }
    }

    delete(model: VoucherConfiguration) {
        this.confirmationService.confirm({
            message: 'Esta seguro de eliminar a '.concat(model.serialNumber + ' ' + model.voucherCorrelative).concat(' ?'),
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.vouchers = this.vouchers.filter(val => val.id !== model.id);
                this.voucher = {};
                this.voucherConfigurationService.delete(model.id).subscribe(data => {
                    this.showMsg('success', 'Se eliminó correctamente', 'Proveedor');
                }, error => {
                    const errorMessage =
                        error.message !== undefined
                            ? error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage, 'Proveedor');

                });

            }
        });
    }

    refreshTable() {
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    search() {
        this.pTable.reset();
    }

    clearFilter() {
        this.document = undefined;
        this.filterGlobal = undefined;
    }

    showMsg(type: string, msg: string, title: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: title, detail: msg });
    }

    isInvalidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
    }
}
