import {Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Ubigee} from "../../model/ubigee";
import {Table, TableLazyLoadEvent} from "primeng/table";
import {DocumentTypeService} from "../../service/document-type.service";
import {UbigeeService} from "../../service/ubigee.service";
import {CustomValidators} from "../../validator/sync/custom-validators";
import {MessageValidators} from "../../validator/message-validators";
import {CustomerService} from "../../service/customer.service";
import {Customer} from "../../model/customer";
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { CustomerExcel } from 'src/app/model/customer-excel';
import {Constants} from "../../utilities/constants";
import {findIndexById} from "../../utilities/function";
import {Person} from "../../model/person";
import { DocumentType } from 'src/app/model/document-type';
import { Subscription, take } from 'rxjs';
import { PersonService } from 'src/app/service/person.service';
import { Reniec } from 'src/app/model/reniec';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.scss']
})
export class CustomerComponent implements OnInit, OnDestroy {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    customers: Customer[] = [];
    customer: Customer;
    documentsType: DocumentType[] = [];
    modelForm: FormGroup;
    ubigees: Ubigee[] = [];
    @ViewChild('dt1') pTable: Table;
    items: MenuItem[];
    formSearch: FormGroup;
    subscriptions: Subscription[] = [];

    constructor(private readonly customerService: CustomerService, private readonly messageService: MessageService,
                private readonly confirmationService: ConfirmationService, public fb: FormBuilder,
                readonly excelExportService: ExcelExportService<Customer, CustomerExcel>,
                private readonly documentTypeService: DocumentTypeService, private readonly ubiggeService: UbigeeService,
                private readonly personService: PersonService,
                ) { }

    ngOnInit(): void {
        this.loadDocumentType();
        this.getItemTitle();
        this.buildFormSearch();
    }

    getItemTitle(){
        this.items = [
            {label: 'Clientes', icon: 'pi pi-fw pi-id-card'},
        ];
    }

    loadDocumentType() {
        this.documentTypeService.findAll().subscribe((data: DocumentType[]) => {
            this.documentsType = data;
        });
    }

    builderForm() {
        const documentType = this.documentsType.filter(it => it.name == 'DNI')[0];
        this.modelForm = this.fb.group({
            name: [{value:null, disabled: false}, []],
            fatherLastName: [ {value:null, disabled: false}, []],
            motherLastName: [ {value:null, disabled: false}, []],
            businessName: [ {value:null, disabled: false}, []],
            documentNumber: [ null, [Validators.required, CustomValidators.number]],
            documentType: [ documentType, [Validators.required]],
            email: [null, [Validators.email, CustomValidators.email, Validators.maxLength(150)]],
            cellphone: [ null, [CustomValidators.number, CustomValidators.phone]],
            address: [null, [CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            ubigee: [null, [CustomValidators.whiteSpaces, Validators.maxLength(150)]]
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
                console.log('documentType', documentType);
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

    buildFormSearch() {
        this.formSearch = this.fb.group({
            documentNumber: [null, []],
            name: [null, []],
            documentType: [null, []]
        })
    }

    formToModel(): void {
        this.customer.name = this.modelForm.getRawValue().name;
        this.customer.fatherLastName = this.modelForm.getRawValue().fatherLastName;
        this.customer.motherLastName = this.modelForm.getRawValue().motherLastName;
        this.customer.businessName = this.modelForm.getRawValue().businessName;
        this.customer.documentType = this.modelForm.value.documentType;
        this.customer.documentNumber = this.modelForm.value.documentNumber;
        this.customer.address = this.modelForm.value.address;
        this.customer.ubigee = this.modelForm.value.ubigee;
        this.customer.email = this.modelForm.value.email;
        this.customer.cellphone = this.modelForm.value.cellphone;
    }

    modelToForm(model: Customer): void {
        this.modelForm.patchValue({
            documentNumber: model.documentNumber,
            documentType: model.documentType,
            email: model.email,
            cellphone: model.cellphone,
            address: model.address,
            ubigee: model.ubigee
        });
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
        if(!ubigeo) return;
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
        this.customerService.findAllPage(params.join('&')).subscribe(data => {
                this.customers = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error => {
                this.customers = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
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

        if (this.documentTypeSearch.value){
            params.push(`document_type_id=${this.documentTypeSearch.value.id}`);
        }
        return params;
    }

    open() {
        this.customer = {};
        this.builderForm();
        this.dialog = true;

    }

    edit(customer: Customer) {
        this.customer = { ...customer };
        this.builderForm();
        this.modelToForm(customer);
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

    get nameSearch() {
        return this.formSearch.get('name');
    }

    get documentNumberSearch() {
        return this.formSearch.get('documentNumber');
    }

    get documentTypeSearch() {
        return this.formSearch.get('documentType');
    }

    save() {
        if(this.isInvalidForm) return;
        if(this.isPristineForm) return;
        if (this.modelForm.valid) {
            this.formToModel();
            const customerId = this.customer.id;
            this.customerService.save(this.customer).subscribe( data => {
                if (customerId) {
                    this.customers[findIndexById(data.id, this.customers)] = data;
                    this.showMsg('success', 'Registro actualizado');
                } else {
                    this.customers.push(data);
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

            this.customers = [...this.customers];
            this.customer = {};
        }
    }

    delete(model: Customer) {
        this.confirmationService.confirm({
            message: `¿Esta seguro de eliminar al cliente <strong>${model.name} ${model.fatherLastName}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            key: 'deleteCustomer',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.customers = this.customers.filter(val => val.id !== model.id);
                this.customer = {};
                this.customerService.delete(model.id).subscribe(() => {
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
        const loadDataRequest: LoadDataRequest<Customer, CustomerExcel> = {
            service: this.customerService,
            generalExcel: new CustomerExcel(),
            filterParams: this.filterParams,
            rowsPerPage: 500,
            filename: 'Customer',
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

    searchPerson() {
        if (this.documentNumber.errors) {
            this.showMsg('error', 'Por favor, digite un número de documento válido.');
            return;
        }
        const documentType = this.documentType.value;
        const documentNumber = this.documentNumber.value;
        switch (documentType.name) {
            case 'RUC':
                this.name.clearValidators();
                this.fatherLastName.clearValidators();
                this.motherLastName.clearValidators();
                this.businessName.addValidators([Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(250)]);
                this.modelForm.updateValueAndValidity();
                this.findByRucNumber(documentNumber);
                break;
            default:
                this.name.addValidators([Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]);
                this.fatherLastName.addValidators([Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]);
                this.motherLastName.addValidators([Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]);
                this.businessName.clearValidators();
                this.modelForm.updateValueAndValidity();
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
                        businessName: '',
                        address: '',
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

    clearFilter() {
        this.buildFormSearch();
    }

    showMsg(type: 'error'|'warn'|'info'|'success', msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Cliente', detail: msg });
    }

    isInvalidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
    }

    ngOnDestroy(): void {
        this.subscriptions.forEach(subscription => subscription.unsubscribe());
    }
}
