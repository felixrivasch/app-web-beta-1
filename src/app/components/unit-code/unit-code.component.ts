import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {SaleStation} from "../../model/sale-station";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Table, TableLazyLoadEvent} from "primeng/table";
import {CustomValidators} from "../../validator/sync/custom-validators";
import {MessageValidators} from "../../validator/message-validators";
import {UnitCode} from "../../model/unit-code";
import {UnitCodeService} from "../../service/unit-code.service";
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { UnitCodeExcel } from 'src/app/model/unit-code-excel';
import {Constants} from "../../utilities/constants";
import {findIndexById} from "../../utilities/function";

@Component({
  selector: 'app-unit-code',
  templateUrl: './unit-code.component.html',
  styleUrls: ['./unit-code.component.scss']
})
export class UnitCodeComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    unitCodes: UnitCode[] = [];
    unitCode: UnitCode;
    modelForm: FormGroup;
    items: MenuItem[];

    @ViewChild('dt1') pTable: Table;
    constructor(private readonly messageService: MessageService, private readonly confirmationService: ConfirmationService,
                public fb: FormBuilder, private readonly unitCodeService: UnitCodeService,
                readonly excelExportService: ExcelExportService<UnitCode, UnitCodeExcel>) {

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
            { field: 'actions', header: '#', width: '20px', minWidth: '5rem' },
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


    loadLazy(event: TableLazyLoadEvent) {
        const params = [];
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
        this.unitCodeService.findAllPage(params.join('&')).subscribe( {
            next: (data) => {
                this.unitCodes = data['content'];
                this.totalRecords = data['totalElements'];
            }, error: error => {
            this.unitCodes = [];
            const errorMessage =
                error.error.message !== undefined
                    ? error.error.message
                    : Constants.ERROR_MESSAGE;
            this.showMsg('error', errorMessage)
            }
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
            const unitCodeId = this.unitCode.id;
            this.unitCodeService.save(this.unitCode).subscribe( {
                next:(data: SaleStation) => {
                    if (unitCodeId) {
                        this.unitCodes[findIndexById(data.id, this.unitCodes)] = data;
                        this.showMsg('success', 'Registro actualizado');
                    } else {
                        this.unitCodes.unshift(data);
                        this.showMsg('success', 'Registro creado');
                    }
                    this.dialog = false;
                }, error: (error: any) => {
                    const errorMessage =
                        error.error.message !== undefined
                            ? error.error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage);
                }
            });
            this.unitCodes = [...this.unitCodes];
            this.unitCode = {};
        }
    }

    delete(model: UnitCode) {
        this.confirmationService.confirm({
            message: `¿Está seguro de eliminar a <strong>${model.description}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            key: 'delete',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.unitCodes = this.unitCodes.filter(val => val.id !== model.id);
                this.unitCode = {};
                this.unitCodeService.delete(model.id).subscribe(() => {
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

    exportExcel() {
        const LoadDataRequest: LoadDataRequest<UnitCode, UnitCodeExcel> = {
            service: this.unitCodeService,
            generalExcel: new UnitCodeExcel(UnitCode.initialize()),
            filterParams: [],
            rowsPerPage: 500,
            filename: 'Unit_codes',
            headerHeight: 21,
            rowHeight: 18,
            tableColor: '4444a3',
            headerColor: 'FFFFFF',
            horizontalRowAlign: 'center',
            verticalRowAlign: 'middle'
        }
        this.excelExportService.exportExcel(LoadDataRequest);
    }

    search() {
        this.pTable.reset();
    }

    clearFilter() {
    }

    showMsg(type: string, msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Unidad de Medida', detail: msg });
    }


    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
    }

    isValidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }

}
