import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {VoucherConfiguration} from "../../model/voucher-configuration";
import {SaleStation} from "../../model/sale-station";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Sucursal} from "../../model/sucursal";
import {Table} from "primeng/table";
import {SucursalService} from "../../service/sucursal.service";
import {SaleStationService} from "../../service/sale-station.service";
import {CustomValidators} from "../../validator/sync/custom-validators";
import {Constants} from "../utilities/shared/constants";
import {findIndexById} from "../utilities/shared/function";
import {MessageValidators} from "../../validator/message-validators";
import {UnitCode} from "../../model/unit-code";
import {UnitCodeService} from "../../service/unit-code.service";

@Component({
  selector: 'app-unit-code',
  templateUrl: './unit-code.component.html',
  styleUrls: ['./unit-code.component.scss']
})
export class UnitCodeComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: LazyLoadEvent;
    cols: any[];
    dialog: boolean;
    unitCodes: UnitCode[] = [];
    unitCode: UnitCode;
    modelForm: FormGroup;
    items: MenuItem[];

    @ViewChild('dt1') pTable: Table;
    constructor(private readonly messageService: MessageService, private readonly confirmationService: ConfirmationService,
                public fb: FormBuilder, private readonly unitCodeService: UnitCodeService) {

    }

    ngOnInit(): void {
        this.buildColsTable();
        this.getItemTitle();
    }

    getItemTitle(){
        this.items = [
            {label: 'Unidades de medida', icon: 'pi pi-fw pi-pound'},
        ];
    }

    buildColsTable() {
        this.cols = [
            { field: 'createdAt', header: 'Fecha registro', width: '20rem', minWidth: '10rem' },
            { field: 'code', header: 'Codigo', width: '7rem', minWidth: '15rem' },
            { field: 'description', header: 'Descripción', width: '11rem', minWidth: '15rem' },
            { field: 'actions', header: '', width: '10rem', minWidth: '9rem' }
        ];
    }

    builderForm() {
        this.modelForm = this.fb.group({
            code: ['', [ Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150) ]],
            description: [ '', [ Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150) ]]
        });
    }

    formToModel(): void {
        this.unitCode.code = this.modelForm.value.code;
        this.unitCode.description = this.modelForm.value.description;
    }

    modelToForm(model: UnitCode): void {
        this.modelForm.patchValue({
            code: model.code,
            description: model.description,
        });
    }


    loadLazy(event: LazyLoadEvent) {
        const params = [];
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

        this.unitCodeService.findAllPage(params.join('&')).subscribe(data => {
                this.unitCodes = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error => {
                this.unitCodes = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                console.log(errorMessage);
            });
    }

    open() {
        this.unitCode = {};
        this.builderForm();
        this.dialog = true;
    }

    edit(unitCode: UnitCode) {
        this.unitCode = { ...unitCode };
        this.builderForm();
        this.modelToForm(unitCode);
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
            const unitCodeId = this.unitCode.id;
            this.unitCodeService.save(this.unitCode).subscribe( {
                next:(data: SaleStation) => {
                    if (unitCodeId) {
                        this.unitCodes[findIndexById(data.id, this.unitCodes)] = data;
                        this.showMsg('success', 'Registro actualizado', 'Unidad de medida');
                    } else {
                        this.unitCodes.push(data);
                        this.showMsg('success', 'Registro creado', 'Unidad de medida');
                    }
                    this.dialog = false;
                }, error: (error: any) => {
                    const errorMessage =
                        error.error.message !== undefined
                            ? error.error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage, 'Unidad de medida');
                }
            });
            this.unitCodes = [...this.unitCodes];
            this.unitCode = {};
        }
    }

    delete(model: UnitCode) {
        this.confirmationService.confirm({
            message: 'Esta seguro de eliminar a '.concat(model.description.concat(' ?')),
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            key: 'delete',
            accept: () => {
                this.unitCodes = this.unitCodes.filter(val => val.id !== model.id);
                this.unitCode = {};
                this.unitCodeService.delete(model.id).subscribe(() => {
                    this.showMsg('success', 'Se eliminó correctamente', 'Unidad de medida');
                }, error => {
                    const errorMessage =
                        error.message !== undefined
                            ? error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage, 'Unidad de medida');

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
    }

    showMsg(type: string, msg: string, title: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: title, detail: msg });
    }


    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
    }

    isValidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }

}
