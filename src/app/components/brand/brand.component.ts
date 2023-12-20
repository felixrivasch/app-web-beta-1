import { Component, OnInit, ViewChild } from '@angular/core';
import { ConfirmationService, LazyLoadEvent, MenuItem, MessageService } from "primeng/api";

import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { CustomValidators } from "../../validator/sync/custom-validators";
import { MessageValidators } from "../../validator/message-validators";
import { BrandService } from "../../service/brand.service";
import { Brand } from "../../model/brand";
import { Table, TableLazyLoadEvent } from "primeng/table";
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { BrandExcel } from 'src/app/model/brand-excel';
import { Constants } from 'src/app/utilities/constants';
import { findIndexById } from 'src/app/utilities/function';

@Component({
    selector: 'app-brand',
    templateUrl: './brand.component.html',
    styleUrls: ['./brand.component.scss']
})
export class BrandComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    // lazyLoadEvent: LazyLoadEvent;
    lazyLoadEvent: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    submitted: boolean;
    brands: Brand[] = [];
    brand: Brand;
    modelForm: FormGroup;
    items: MenuItem[];
    @ViewChild("dt1") pTable: Table;
    constructor(private readonly brandService: BrandService, private readonly messageService: MessageService,
        readonly excelExportService: ExcelExportService<Brand, BrandExcel>,
        private readonly confirmationService: ConfirmationService, private readonly fb: FormBuilder) { }

    ngOnInit(): void {
        this.cols = [
            { field: 'actions', header: '#', width: '20px', minWidth: '5rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '200px' },
            { field: 'name', header: 'Nombre', width: '200px' },
            { field: 'actions', header: '', width: '20px' }
        ];
        this.getItemTitle();
    }

    getItemTitle() {
        this.items = [
            { label: 'Marcas', icon: 'pi pi-fw pi-tags' },
        ];
    }

    builderForm() {
        this.modelForm = this.fb.group({
            name: ['', [Validators.required, CustomValidators.whiteSpaces]]
        });
    }

    formToModel(): void {
        this.brand.name = this.modelForm.value.name;

    }

    modelToForm(model: Brand): void {
        this.modelForm.patchValue({
            name: model.name,
        });

    }

    get name() {
        return this.modelForm.get('name');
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

        this.brandService.findAllPage(params.join('&')).subscribe(data => {
            this.brands = data['content'];
            this.totalRecords = data['totalElements'];
        },
            error => {
                this.brands = [];
                const errorMessage =
                    error?.error?.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            });
    }

    hideDialog() {
        this.dialog = false;
        this.submitted = false;
    }

    isValidField(field: string | number) {
        return MessageValidators.show(this.modelForm, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
    }

    open() {
        this.brand = {};
        this.builderForm();
        this.dialog = true;
    }

    edit(brand: Brand) {
        this.brand = { ...brand };
        this.builderForm();
        this.modelToForm(brand);
        this.dialog = true;
    }

    get isInvalidForm(): boolean {
        if (this.modelForm.invalid) {
            this.modelForm.markAllAsTouched();
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.')
        }
        return this.modelForm.invalid;
    }

    get isPristineForm(): boolean {
        if (this.modelForm.pristine) {
            this.showMsg('info', 'Por favor, edite al menos un campo.')
        }
        return this.modelForm.pristine;
    }

    save() {
        if (this.isInvalidForm) return;
        if (this.isPristineForm) return;
        this.formToModel();
        const brandId = this.brand.id;
        this.brandService.save(this.brand).subscribe(data => {
            if (brandId) {
                this.brands[findIndexById(data.id, this.brands)] = data;
                this.showMsg('success', 'Registro actualizado');
            } else {
                this.brands.unshift(data);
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

        this.brands = [...this.brands];
        this.brand = {};
    }

    delete(brand: Brand) {
        this.confirmationService.confirm({
            message: `¿Está seguro de eliminar la marca <strong>${brand.name}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            key: 'delete',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.brand = {};
                this.brandService.delete(brand.id).subscribe(() => {
                    this.brands = this.brands.filter(val => val.id !== brand.id);
                    this.showMsg('success', 'Se eliminó correctamente');
                }, error => {
                    const errorMessage =
                        error.error.message !== undefined
                            ? error.error.message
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
        const loadDataRequest: LoadDataRequest<Brand, BrandExcel> = {
            service: this.brandService,
            generalExcel: new BrandExcel(),
            filterParams: [],
            rowsPerPage: 500,
            filename: 'Brand',
            headerHeight: 21,
            rowHeight: 18,
            tableColor: '4444a3',
            headerColor: 'FFFFFF',
            horizontalRowAlign: 'center',
            verticalRowAlign: 'middle'
        }
        this.excelExportService.exportExcel(loadDataRequest);
    }

    search() {
        this.pTable.reset();
    }

    showMsg(type: string, msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Marca', detail: msg });
    }

}
