import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Table, TableLazyLoadEvent} from "primeng/table";
import {CustomValidators} from "../../validator/sync/custom-validators";
import {MessageValidators} from "../../validator/message-validators";
import {VoucherConfiguration} from "../../model/voucher-configuration";
import {VoucherType} from "../../model/voucher-type";
import {VoucherConfigurationService} from "../../service/voucher-configuration.service";
import {VoucherTypeService} from "../../service/voucher-type.service";
import {Sucursal} from "../../model/sucursal";
import {SucursalService} from "../../service/sucursal.service";
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { VoucherConfigurationExcel } from 'src/app/model/voucher-configuration-excel';
import {Constants} from "../../utilities/constants";
import {findIndexById} from "../../utilities/function";
import {ConfigService} from "../../service/config.service";

@Component({
  selector: 'app-voucher-configuration',
  templateUrl: './voucher-configuration.component.html',
  styleUrls: ['./voucher-configuration.component.scss']
})
export class VoucherConfigurationComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    vouchers: VoucherConfiguration[] = [];
    voucher: VoucherConfiguration;
    vouchersType: VoucherType[] = [];
    modelForm: FormGroup;
    filterGlobal: string;
    sucursal: Sucursal;
    items: MenuItem[];
    formSearch: FormGroup;
    @ViewChild('dt1') pTable: Table;

    constructor(private readonly voucherTypeService: VoucherTypeService, private readonly messageService: MessageService,
                private readonly confirmationService: ConfirmationService, public fb: FormBuilder,
                readonly excelExportService: ExcelExportService<VoucherConfiguration, VoucherConfigurationExcel>,
                private readonly voucherConfigurationService: VoucherConfigurationService, private readonly sucursalService: SucursalService,
                private readonly configService: ConfigService) {
        this.buildColsTable();
    }

    ngOnInit(): void {
        this.sucursal = JSON.parse(localStorage.getItem('sucursal'));
        this.getItemTitle();
        this.loadVoucherType();
        this.buildFormSearch();
        this.changeSucursal();
    }

    getItemTitle(){
        this.items = [
            {label: 'Comprobantes', icon: 'pi pi-fw pi-ticket'},
        ];
    }

    changeSucursal(){
        this.configService.change.subscribe(data=> {
            this.sucursal = data;
            this.search();
        })
    }

    loadVoucherType() {
        this.voucherTypeService.findAll().subscribe((data: any[]) => {
            this.vouchersType = data;
        });
    }

    buildColsTable() {
        this.cols = [
            { field: 'actions', header: '#', width: '20px', minWidth: '5rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '20rem', minWidth: '10rem' },
            { field: 'serialNumber', header: 'Serie', width: '10rem', minWidth: '10rem' },
            { field: 'voucherCorrelative', header: 'Correlativo', width: '11rem', minWidth: '10rem' },
            { field: 'voucherType', header: 'Tipo comprobante', width: '17rem', minWidth: '15rem' },
            { field: 'sucursal', header: 'Sucursal', width: '28rem', minWidth: '13rem' },
            { field: 'actions', header: '', width: '9rem', minWidth: '8rem' }
        ];
    }

    builderForm() {
        this.modelForm = this.fb.group({
            serialNumber: ['', [ CustomValidators.whiteSpaces, Validators.maxLength(100)]],
            voucherCorrelative: [ null, [ CustomValidators.whiteSpaces, Validators.maxLength(100)]],
            voucherType: [ null, [ Validators.required]]
        });
    }

    buildFormSearch() {
        this.formSearch = this.fb.group({
            voucherType: [null, []]
        })
    }

    formToModel(): void {
        this.voucher.serialNumber = this.modelForm.value.serialNumber;
        this.voucher.voucherCorrelative = this.modelForm.value.voucherCorrelative;
        this.voucher.voucherType = this.modelForm.getRawValue().voucherType;
        this.voucher.sucursal = this.sucursal;
    }

    modelToForm(model: VoucherConfiguration): void {
        this.modelForm.patchValue({
            serialNumber: model.serialNumber,
            voucherCorrelative: model.voucherCorrelative,
            voucherType: model.voucherType
        });
    }


    loadLazy(event: TableLazyLoadEvent) {
        let params = [];
        this.lazyLoadEvent = event;
        this.perPage = event.rows;
        const pageNumber = event.first / this.perPage;

        params.push(`pageNumber=${pageNumber}`);
        params.push(`perPage=${this.perPage}`);

        if (event.sortOrder) {
            params.push(`sortOrder=${event.sortOrder}`);
        }
        if (event.sortField) {
            params.push(`sortField=${event.sortField}`);
        }

        if (this.sucursal !== undefined) {
            params.push(`sucursal_id=${this.sucursal.id}`);
        }

        params = params.concat(this.filterParams);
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
                this.showMsg('error', errorMessage)
            });
    }

    get filterParams(): string[] {
        const params = [];
        if (this.typeSearch.value){
            params.push(`voucher_type_id=${this.typeSearch.value.id}`);
        }

        return params;
    }

    open() {
        this.voucher = {};
        this.builderForm();
        this.dialog = true;
    }

    edit(voucherConfiguration: VoucherConfiguration) {
        this.voucher = { ...voucherConfiguration };
        this.builderForm();
        this.modelForm.get('voucherType').disable();
        this.modelToForm(voucherConfiguration);
        this.dialog = true;
    }

    hideDialog() {
        this.dialog = false;
    }

    get typeSearch() {
        return this.formSearch.get('voucherType');
    }

    get isInvalidForm(): boolean {
        if (this.modelForm.invalid) {
            this.modelForm.markAllAsTouched();
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.');
        }
        return this.modelForm.invalid;
    }

    get isPristineForm(): boolean {
        if (this.modelForm.pristine) {
            this.showMsg('info', 'Por favor, edite al menos un campo.');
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
                    this.showMsg('success', 'Registro actualizado');
                } else {
                    this.vouchers.unshift(data);
                    this.showMsg('success', 'Registro creado');
                }
                this.dialog = false;
            }, error => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            });
            this.vouchers = [...this.vouchers];
            this.voucher = {};
        }
    }

    delete(model: VoucherConfiguration) {
        this.confirmationService.confirm({
            message: `¿Está seguro de eliminar el tipo de comprobante <strong>${model.voucherType.name}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            key: 'delete',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.vouchers = this.vouchers.filter(val => val.id !== model.id);
                this.voucher = {};
                this.voucherConfigurationService.delete(model.id).subscribe(data => {
                    this.showMsg('success', 'Se eliminó correctamente');
                }, error => {
                    const errorMessage =
                        error.message !== undefined
                            ? error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage);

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
       this.buildFormSearch();
    }

    exportExcel() {
        const loadDataRequest: LoadDataRequest<VoucherConfiguration, VoucherConfigurationExcel> = {
            service: this.voucherConfigurationService,
            generalExcel: new VoucherConfigurationExcel(),
            filterParams: this.filterParams,
            rowsPerPage: 500,
            filename: 'Voucher_Configuration',
            headerHeight: 21,
            rowHeight: 18,
            tableColor: '4444a3',
            headerColor: 'FFFFFF',
            horizontalRowAlign: 'center',
            verticalRowAlign: 'middle'
        }
        this.excelExportService.exportExcel(loadDataRequest);
    }

    showMsg(type: string, msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Configuración de Comprobante', detail: msg });
    }

    isInvalidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
    }
}
