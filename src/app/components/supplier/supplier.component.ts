import {Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import {ConfirmationService, MenuItem, MessageService} from "primeng/api";
import {Supplier} from "../../model/supplier";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Ubigee} from "../../model/ubigee";
import {SupplierService} from "../../service/supplier.service";
import {DocumentTypeService} from "../../service/document-type.service";
import {UbigeeService} from "../../service/ubigee.service";
import {Table, TableLazyLoadEvent} from "primeng/table";
import {MessageValidators} from 'src/app/validator/message-validators';
import {CustomValidators} from 'src/app/validator/sync/custom-validators';
import {ExcelExportService, LoadDataRequest} from 'src/app/service/excel-export.service';
import {SupplierExcel} from 'src/app/model/supplier-excel';
import {Constants} from "../../utilities/constants";
import {findIndexById} from "../../utilities/function";
import {Person} from "../../model/person";
import { PersonService } from 'src/app/service/person.service';
import { Reniec } from 'src/app/model/reniec';
import { Subscription } from 'rxjs';
import { DocumentType } from 'src/app/model/document-type';
import { ConfigService } from 'src/app/service/config.service';

@Component({
  selector: 'app-supplier',
  templateUrl: './supplier.component.html',
  styleUrls: ['./supplier.component.scss']
})
export class SupplierComponent implements OnInit, OnDestroy {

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
    subscriptions: Subscription[] = [];

    constructor(private readonly supplierService: SupplierService, private readonly messageService: MessageService,
                private readonly confirmationService: ConfirmationService, public fb: FormBuilder,
                private readonly documentTypeService: DocumentTypeService, private readonly ubiggeService: UbigeeService,
                readonly excelExportService: ExcelExportService<Supplier, SupplierExcel>,
                private readonly personService: PersonService,
                private readonly configService: ConfigService,
                ) {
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
        this.documentsType = this.configService.documentsType;
    }

    buildColsTable() {
        this.cols = [
            { field: 'actions', header: '#', width: '20px', minWidth: '3rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '20rem', minWidth: '12rem' },
            { field: 'documentType', header: 'Tipo doc.', width: '8rem', minWidth: '8rem' },
            { field: 'documentNumber', header: 'Documento', width: '11rem', minWidth: '10rem' },
            { field: 'businessName', header: 'Razón social ó Nombres', width: '30rem', minWidth: '25rem' },
            // { field: 'fullName', header: 'Nombres y apellidos', width: '6rem', minWidth: '15rem' },
            { field: 'ubigee', header: 'Ciudad / Distrito', width: '28rem', minWidth: '13rem' },
            // { field: 'address', header: 'Dirección', width: '6rem', minWidth: '14rem' },
            // { field: 'cellphone', header: 'Celular', width: '6rem', minWidth: '8rem' },
            // { field: 'email', header: 'Email', width: '6rem', minWidth: '15rem' },
            // { field: 'legalRepresentativeName', header: 'Representante legal', width: '20rem', minWidth: '20rem' },
            { field: 'actions', header: '', width: '10rem', minWidth: '9rem' }
        ];
    }

    builderForm() {
        const documentType = this.documentsType.filter(it => it.name == 'RUC')[0];
        this.modelForm = this.fb.group({
            name: [null, [ CustomValidators.whiteSpaces, Validators.maxLength(100)]],
            fatherLastName: [ null, [ CustomValidators.whiteSpaces, Validators.maxLength(100)]],
            motherLastName: [ null, [ CustomValidators.whiteSpaces, Validators.maxLength(100)]],
            documentNumber: [ null, [Validators.required, CustomValidators.number]],
            documentType: [ documentType, [Validators.required]],
            businessName: [null, [CustomValidators.whiteSpaces]],
            email: [null, [Validators.email, CustomValidators.email, Validators.maxLength(150)]],
            cellphone: [ null, [CustomValidators.number, CustomValidators.phone]],
            address: [null, [CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            ubigee: [null, [CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            legalRepresentativeName: [null, [ CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            legalRepresentativeFatherLastName: [null, [ CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            legalRepresentativeMotherLastName: [null, [ CustomValidators.whiteSpaces, Validators.maxLength(150)]],
        }, {
            validators: [
                CustomValidators.documentNumber,
            ]
        });
        const documentNumberSubs = this.documentNumber.valueChanges.subscribe({
            next: (documentNumber) => {
                this.modelForm.patchValue({
                    name: null,
                    fatherLastName: null,
                    motherLastName: null,
                    businessName: null,
                    address: null,
                });
            }
        });

        const documentTypeSubs = this.documentType.valueChanges.subscribe({
            next: (documentType: DocumentType) => {
                switch (documentType.name) {
                    case 'RUC':
                        this.name.clearValidators();
                        this.fatherLastName.clearValidators();
                        this.motherLastName.clearValidators();
                        this.businessName.addValidators([Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(250)]);
                        this.modelForm.updateValueAndValidity();
                        break;
                    default:
                        this.name.addValidators([Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]);
                        this.fatherLastName.addValidators([Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]);
                        this.motherLastName.addValidators([Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]);
                        this.businessName.clearValidators();
                        this.modelForm.updateValueAndValidity();
                        break;
                }
            }
        })
        this.subscriptions.push(documentNumberSubs, documentTypeSubs);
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
        if(this.documentType.value.name == 'RUC'){
            this.supplier.businessName = this.modelForm.getRawValue().businessName;
            this.supplier.legalRepresentativeName = this.modelForm.value.legalRepresentativeName;
            this.supplier.legalRepresentativeMotherLastName = this.modelForm.value.legalRepresentativeMotherLastName;
            this.supplier.legalRepresentativeFatherLastName = this.modelForm.value.legalRepresentativeFatherLastName;
        } else {
            this.supplier.name = this.modelForm.getRawValue().name;
            this.supplier.fatherLastName = this.modelForm.getRawValue().fatherLastName;
            this.supplier.motherLastName = this.modelForm.getRawValue().motherLastName;
        }

        this.supplier.documentNumber = this.modelForm.value.documentNumber;
        this.supplier.documentType = this.modelForm.value.documentType;
        this.supplier.address = this.modelForm.getRawValue().address;
        this.supplier.ubigee = this.modelForm.value.ubigee || null;
        this.supplier.email = this.modelForm.value.email;
        this.supplier.cellphone = this.modelForm.value.cellphone;
    }

    modelToForm(model: Supplier): void {
        this.modelForm.patchValue({
            documentNumber: model.documentNumber,
            documentType: model.documentType,
            email: model.email,
            cellphone: model.cellphone,
            address: model.address,
            ubigee: model.ubigee
        });
        if(model.documentType.name == 'RUC'){
            this.modelForm.patchValue({
                businessName: model.businessName,
                legalRepresentativeName: model.legalRepresentativeName,
                legalRepresentativeMotherLastName: model.legalRepresentativeMotherLastName,
                legalRepresentativeFatherLastName: model.legalRepresentativeFatherLastName,
            });
        } else {
            this.modelForm.patchValue({
                name: model.name,
                fatherLastName: model.fatherLastName,
                motherLastName: model.motherLastName,
            });
        }
        this.name.setValue(model.name);
        this.fatherLastName.setValue(model.fatherLastName);
        this.motherLastName.setValue(model.motherLastName);
        this.businessName.setValue(model.businessName);

        this.getCity(model.ubigee);
    }


    filterCitiesByNombre(event: any) {
        const query = event.query;
        this.ubiggeService.findCity(query).subscribe(data => {
            this.ubigees = data;
        });
    }


    getCity(ubigeo: Ubigee) {
        if (!ubigeo) return;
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

    get documentType() {
        return this.modelForm.get('documentType');
    }
    get documentNumber() {
        return this.modelForm.get('documentNumber');
    }
    get name() {
        return this.modelForm.get('name');
    }
    get fatherLastName() {
        return this.modelForm.get('fatherLastName');
    }
    get motherLastName() {
        return this.modelForm.get('motherLastName');
    }
    get businessName() {
        return this.modelForm.get('businessName');
    }
    get address() {
        return this.modelForm.get('address');
    }
    get legalRepresentativeName() {
        return this.modelForm.get('legalRepresentativeName');
    }
    get legalRepresentativeFatherLastName() {
        return this.modelForm.get('legalRepresentativeFatherLastName');
    }
    get legalRepresentativeMotherLastName() {
        return this.modelForm.get('legalRepresentativeMotherLastName');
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

    searchPerson() {
        if (this.documentNumber.errors) {
            this.showMsg('error', 'Por favor, digite un número de documento válido.');
            return;
        }
        this.modelForm.patchValue({
            name: null,
            fatherLastName: null,
            motherLastName: null,
            businessName: null,
            email: null,
            cellphone: null,
            address: null,
            ubigee: null,
            legalRepresentativeName: null,
            legalRepresentativeFatherLastName: null,
            legalRepresentativeMotherLastName: null,
        });
        const documentType = this.documentType.value;
        const documentNumber = this.documentNumber.value;
        switch (documentType.name) {
            case 'RUC':
                this.findByRucNumber(documentNumber);
                break;
            default:
                this.findByDniOrCeNumber(documentType.name, documentNumber);
                break;
        }
    }


    findByDniOrCeNumber(documentType: string, dniNumber: string) {
        this.personService.findByDocumentNumber(documentType, dniNumber).subscribe({
            next: (personReniec: Reniec) => {
                if (personReniec) {
                    this.modelForm.patchValue({
                        name: personReniec.name,
                        fatherLastName: personReniec.fatherLastName,
                        motherLastName: personReniec.motherLastName,
                    });
                    this.modelForm.get('name').disable();
                    this.modelForm.get('fatherLastName').disable();
                    this.modelForm.get('motherLastName').disable();
                } else {
                    this.modelForm.patchValue({
                        name: null,
                        fatherLastName: null,
                        motherLastName: null,
                    });
                    this.modelForm.get('name').enable();
                    this.modelForm.get('fatherLastName').enable();
                    this.modelForm.get('motherLastName').enable();
                }
            },
            error: (error) => {
                this.showMsg('warn', `Ocurrió un problema al consultar el ${documentType}`);
            }
        });
    }

    findByRucNumber(rucNumber: string) {
        this.personService.findByDocumentNumber('RUC', rucNumber).subscribe({
            next: (personReniec: Reniec) => {
                if (personReniec) {
                    this.modelForm.patchValue({
                        businessName: personReniec.businessName,
                        address: personReniec.address,
                    });
                    this.modelForm.get('businessName').disable();
                    this.modelForm.get('address').disable();
                } else {
                    this.modelForm.patchValue({
                        businessName: null,
                        address: null,
                    })
                    this.modelForm.get('businessName').enable();
                    this.modelForm.get('address').enable();
                }
            },
            error: (error) => {
                this.showMsg('warn', `Ocurrió un problema al consultar el RUC`);
            }
        })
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
                    this.suppliers.unshift(data);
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

    ngOnDestroy(): void {
        this.subscriptions.forEach(subscription => subscription.unsubscribe());
    }
}
