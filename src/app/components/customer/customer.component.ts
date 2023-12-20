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
    customerDialog: boolean = false;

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

    buildFormSearch() {
        this.formSearch = this.fb.group({
            documentNumber: [null, []],
            name: [null, []],
            documentType: [null, []]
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
        this.customer = null;
        this.dialog = true;
    }

    edit(customer: Customer) {
        this.customer = { ...customer };
        this.dialog = true;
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

    addCustomer(emit: {customer: Customer, show: boolean}) {
        this.dialog = emit.show;
        if (!emit.customer) return;

        const customerId = this.customer?.id;
        if (customerId) {
            this.customers[findIndexById(emit.customer.id, this.customers)] = emit.customer;
            this.showMsg('success', 'Registro actualizado');
        } else {
            this.customers.unshift(emit.customer);
            this.showMsg('success', 'Registro creado');
        }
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
