import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {Supplier} from "../../model/supplier";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Ubigee} from "../../model/ubigee";
import {SupplierService} from "../../service/supplier.service";
import {DocumentTypeService} from "../../service/document-type.service";
import {UbigeeService} from "../../service/ubigee.service";
import {Table, TableLazyLoadEvent} from "primeng/table";
import { MessageValidators } from 'src/app/validator/message-validators';
import { CustomValidators } from 'src/app/validator/sync/custom-validators';
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { SupplierExcel } from 'src/app/model/supplier-excel';
import {Constants} from "../../utilities/constants";
import {findIndexById} from "../../utilities/function";
import {Person} from "../../model/person";

@Component({
  selector: 'app-supplier',
  templateUrl: './supplier.component.html',
  styleUrls: ['./supplier.component.scss']
})
export class SupplierComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    suppliers: Supplier[] = [];
    supplier: Supplier;
    documentsType: DocumentType[] = [];
    modelForm: FormGroup;
    ubigees: Ubigee[] = [];
    @ViewChild('dt1') pTable: Table;
    items: MenuItem[];
    formSearch: FormGroup;

    constructor(private readonly supplierService: SupplierService, private readonly messageService: MessageService,
                private readonly confirmationService: ConfirmationService, public fb: FormBuilder,
                private readonly documentTypeService: DocumentTypeService, private readonly ubiggeService: UbigeeService,
                readonly excelExportService: ExcelExportService<Supplier, SupplierExcel>) {
                    this.buildColsTable();
                }

    ngOnInit(): void {
        this.loadDocumentType();
        this.getItemTitle();
        this.buildFormSearch();

    }

    getItemTitle(){
        this.items = [
            {label: 'Proveedores', icon: 'pi pi-fw pi-briefcase'},
        ];
    }
    loadDocumentType() {
        this.documentTypeService.findAll().subscribe((data: any[]) => {
            this.documentsType = data;
        });
    }

    buildColsTable() {
        this.cols = [
            { field: 'actions', header: '#', width: '20px', minWidth: '5rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '20rem', minWidth: '10rem' },
            { field: 'documentType', header: 'Tipo de Documento', width: '7rem', minWidth: '10rem' },
            { field: 'documentNumber', header: 'Documento', width: '11rem', minWidth: '10rem' },
            { field: 'businessName', header: 'Razón Social', width: '17rem', minWidth: '15rem' },
            { field: 'ubigee', header: 'Ciudad / Distrito', width: '28rem', minWidth: '13rem' },
            { field: 'address', header: 'Dirección', width: '6rem', minWidth: '14rem' },
            { field: 'cellphone', header: 'Celular', width: '6rem', minWidth: '8rem' },
            { field: 'email', header: 'Email', width: '6rem', minWidth: '15rem' },
            { field: 'legalRepresentativeName', header: 'Representante legal', width: '20rem', minWidth: '20rem' },
            { field: 'actions', header: '', width: '10rem', minWidth: '9rem' }
        ];
    }

    builderForm() {
        this.modelForm = this.fb.group({
            name: ['', [ CustomValidators.whiteSpaces, Validators.maxLength(100)]],
            fatherLastName: [ '', [ CustomValidators.whiteSpaces, Validators.maxLength(100)]],
            motherLastName: [ '', [ CustomValidators.whiteSpaces, Validators.maxLength(100)]],
            documentNumber: [ '', [Validators.required, CustomValidators.number]],
            documentType: [ null, [Validators.required]],
            businessName: ['', [CustomValidators.whiteSpaces]],
            email: ['', [Validators.required, Validators.email, CustomValidators.email, Validators.maxLength(150)]],
            cellphone: [ null, [Validators.required, CustomValidators.number, CustomValidators.phone]],
            address: ['', [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            ubigee: [null, [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]]
        }, {
            validators: [
                CustomValidators.documentNumber,
            ]
        });
    }

    buildFormSearch() {
        this.formSearch = this.fb.group({
            documentNumber: [null, []],
            name: [null, []],
            businessName: [null, []],
            documentType: [null, []]
        })
    }


    formToModel(): void {
        let person: Person = {};
        this.supplier.legalRepresentativeName = this.modelForm.value.name;
        this.supplier.legalRepresentativeMotherLastName = this.modelForm.value.motherLastName;
        this.supplier.legalRepresentativeFatherLastName = this.modelForm.value.fatherLastName;
        this.supplier.documentNumber = this.modelForm.value.documentNumber;
        this.supplier.documentType = this.modelForm.value.documentType;
        this.supplier.address = this.modelForm.value.address;
        this.supplier.ubigee = this.modelForm.value.ubigee;
        this.supplier.businessName = this.modelForm.value.businessName;
        this.supplier.email = this.modelForm.value.email;
        this.supplier.cellphone = this.modelForm.value.cellphone;
    }

    modelToForm(model: Supplier): void {
        this.modelForm.patchValue({
            businessName: model.businessName,
            name: model.legalRepresentativeName,
            fatherLastName: model.legalRepresentativeFatherLastName,
            motherLastName: model.legalRepresentativeMotherLastName,
            documentNumber: model.documentNumber,
            documentType: model.documentType,
            email: model.email,
            cellphone: model.cellphone,
            address: model.address,
            ubigee: model.ubigee
        });

        this.getCity(model.ubigee);
    }


    filterCitiesByNombre(event: any) {
        const query = event.query;
        this.ubiggeService.findCity(query).subscribe(data => {
            this.ubigees = data;
        });
    }


    getCity(ubigeo: Ubigee) {
        const params = [
            `departmentCode=${ubigeo.departmentCode}`,
            `provinceCode=${ubigeo.provinceCode}`,
            `districtCode=${ubigeo.districtCode}`
        ];
        this.ubiggeService.getCity(params.join('&')).subscribe(
            data => {
                if (data != null) {
                    this.modelForm.patchValue({
                        ubigee: data
                    });
                }

            }
        );

    }


    get nameSearch() {
        return this.formSearch.get('name');
    }

    get documentNumberSearch() {
        return this.formSearch.get('documentNumber');
    }

    get businessNameSearch() {
        return this.formSearch.get('businessName');
    }

    get documentTypeSearch() {
        return this.formSearch.get('documentType');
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

        params = params.concat(this.filterParams);
        this.supplierService.findAllPage(params.join('&')).subscribe(data => {
                this.suppliers = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error => {
                this.suppliers = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage)
            });
    }

    get filterParams(): string[] {
        const params = [];

        if (this.nameSearch.value){
            params.push(`name=${this.nameSearch.value}`);
        }
        if (this.documentNumberSearch.value){
            params.push(`document_number=${this.documentNumberSearch.value}`);
        }

        if (this.businessNameSearch.value){
            params.push(`business_name=${this.businessNameSearch.value}`);
        }

        if (this.documentTypeSearch.value){
            params.push(`document_type_id=${this.documentTypeSearch.value.id}`);
        }
        return params;
    }

    open() {
        this.supplier = {};
        this.builderForm();
        this.dialog = true;
    }

    edit(supplier: Supplier) {
        this.supplier = { ...supplier };
        this.builderForm();
        this.modelToForm(supplier);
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
            const supplierId = this.supplier.id;
            this.supplierService.save(this.supplier).subscribe( data => {
                if (supplierId) {
                    this.suppliers[findIndexById(data.id, this.suppliers)] = data;
                    this.showMsg('success', 'Registro actualizado');
                } else {
                    this.suppliers.push(data);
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
            this.suppliers = [...this.suppliers];
            this.supplier = {};
        }
    }

    delete(model: Supplier) {
        this.confirmationService.confirm({
            message: `¿Está seguro de eliminar el proveedor <strong>${model.businessName}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            key: 'delete',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.suppliers = this.suppliers.filter(val => val.id !== model.id);
                this.supplier = {};
                this.supplierService.delete(model.id).subscribe(data => {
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
        const LoadDataRequest: LoadDataRequest<Supplier, SupplierExcel> = {
            service: this.supplierService,
            generalExcel: new SupplierExcel(),
            filterParams: [],
            rowsPerPage: 500,
            filename: 'Supppliers',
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
        this.buildFormSearch();
    }

    showMsg(type: 'error'|'warn'|'info'|'success', msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Proveedor', detail: msg });
    }

    isInvalidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }

    getFieldMessageError(field: string | number, message?: string): string | null {
        return MessageValidators.message(this.modelForm, field, message);
    }
}
