import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {Supplier} from "../../model/supplier";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Ubigee} from "../../model/ubigee";
import {SupplierService} from "../../service/supplier.service";
import {DocumentTypeService} from "../../service/document-type.service";
import {UbigeeService} from "../../service/ubigee.service";
import {findIndexById} from "../utilities/shared/function";
import {Constants} from "../utilities/shared/constants";
import {Table} from "primeng/table";
import { MessageValidators } from 'src/app/validator/message-validators';
import { CustomValidators } from 'src/app/validator/sync/custom-validators';

@Component({
  selector: 'app-supplier',
  templateUrl: './supplier.component.html',
  styleUrls: ['./supplier.component.scss']
})
export class SupplierComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: LazyLoadEvent;
    cols: any[];
    dialog: boolean;
    suppliers: Supplier[] = [];
    supplier: Supplier;
    documentsType: DocumentType[] = [];
    modelForm: FormGroup;
    filterGlobal: string;
    document: string;
    filteredCities: Ubigee[] = [];
    ubigees: Ubigee[] = [];
    @ViewChild('dt1') pTable: Table;
    items: MenuItem[];

    constructor(private readonly supplierService: SupplierService, private readonly messageService: MessageService,
                private readonly confirmationService: ConfirmationService, public fb: FormBuilder,
                private readonly documentTypeService: DocumentTypeService, private readonly ubiggeService: UbigeeService) {
                    this.buildColsTable();
                }

    ngOnInit(): void {
        this.loadDocumentType();
        this.getItemTitle();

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
            { field: 'createdAt', header: 'Fecha registro', width: '20rem', minWidth: '10rem' },
            { field: 'documentType', header: 'Tipo de Documento', width: '7rem', minWidth: '10rem' },
            { field: 'documentNumber', header: 'Documento', width: '11rem', minWidth: '10rem' },
            { field: 'businessName', header: 'Razón Social', width: '17rem', minWidth: '15rem' },
            { field: 'ubigee', header: 'Ciudad / Distrito', width: '28rem', minWidth: '13rem' },
            { field: 'address', header: 'Dirección', width: '6rem', minWidth: '14rem' },
            { field: 'cellphone', header: 'Celular', width: '6rem', minWidth: '8rem' },
            { field: 'email', header: 'Email', width: '6rem', minWidth: '15rem' },
            { field: 'name', header: 'Nombres', width: '10rem', minWidth: '12rem' },
            { field: 'fatherLastName', header: 'Apellido Paterno', width: '12rem', minWidth: '12rem' },
            { field: 'motherLastName', header: 'Apellido Materno', width: '12rem', minWidth: '12rem' },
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

    formToModel(): void {
        this.supplier.name = this.modelForm.value.name;
        this.supplier.businessName = this.modelForm.value.businessName;
        this.supplier.fatherLastName = this.modelForm.value.fatherLastName;
        this.supplier.motherLastName = this.modelForm.value.motherLastName;
        this.supplier.documentNumber = this.modelForm.value.documentNumber;
        this.supplier.documentType = this.modelForm.value.documentType;
        this.supplier.email = this.modelForm.value.email;
        this.supplier.cellphone = this.modelForm.value.cellphone;
        this.supplier.address = this.modelForm.value.address;
        this.supplier.ubigee = this.modelForm.value.ubigee;
    }

    modelToForm(model: Supplier): void {
        this.modelForm.patchValue({
            name: model.name,
            businessName: model.businessName,
            fatherLastName: model.fatherLastName,
            motherLastName: model.motherLastName,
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
        if (this.filterGlobal !== undefined) {
            params.push(`filterGlobal=${this.filterGlobal}`);
        }
        if (this.document !== undefined) {
            params.push(`documentNumber=${this.document}`);
        }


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
                console.log(errorMessage);
            });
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
            const supplierId = this.supplier.id;
            this.supplierService.save(this.supplier).subscribe( data => {
                if (supplierId) {
                    this.suppliers[findIndexById(data.id, this.suppliers)] = data;
                    this.showMsg('success', 'Registro actualizado', 'Proveedor');
                } else {
                    this.suppliers.push(data);
                    this.showMsg('success', 'Registro creado', 'Proveedor');
                }
                this.dialog = false;
            }, error => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage, 'Proveedor');
                console.log(errorMessage);
            });
            this.suppliers = [...this.suppliers];
            this.supplier = {};
        }
    }

    delete(model: Supplier) {
        this.confirmationService.confirm({
            message: 'Esta seguro de eliminar a '.concat(model.businessName).concat(' ?'),
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            key: 'delete',
            accept: () => {
                this.suppliers = this.suppliers.filter(val => val.id !== model.id);
                this.supplier = {};
                this.supplierService.delete(model.id).subscribe(data => {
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
