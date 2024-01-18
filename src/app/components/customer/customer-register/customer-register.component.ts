import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogModule } from 'primeng/dialog';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { ButtonModule } from 'primeng/button';
import { DocumentType } from 'src/app/model/document-type';
import { MessageValidators } from 'src/app/validator/message-validators';
import { CustomerService } from 'src/app/service/customer.service';
import { MessageService } from 'primeng/api';
import { DocumentTypeService } from 'src/app/service/document-type.service';
import { UbigeeService } from 'src/app/service/ubigee.service';
import { PersonService } from 'src/app/service/person.service';
import { Reniec } from 'src/app/model/reniec';
import { CustomValidators } from 'src/app/validator/sync/custom-validators';
import { Subscription } from 'rxjs';
import { Ubigee } from 'src/app/model/ubigee';
import { Customer } from 'src/app/model/customer';
import { findIndexById } from 'src/app/utilities/function';
import { Constants } from 'src/app/utilities/constants';
import { InputTextModule } from 'primeng/inputtext';
import { ConfigService } from 'src/app/service/config.service';

@Component({
    selector: 'app-customer-register',
    standalone: true,
    imports: [CommonModule,
        DialogModule,
        ReactiveFormsModule,
        DropdownModule,
        AutoCompleteModule,
        ButtonModule,
        InputTextModule,
    ],
    providers: [
        DocumentTypeService,
        UbigeeService,
        
    ],
    templateUrl: './customer-register.component.html',
    styleUrls: ['./customer-register.component.scss']
})
export class CustomerRegisterComponent implements OnInit {

    @Input() dialog: boolean = false;
    @Input() customer: Customer = null;
    @Output() _customer: EventEmitter<{customer: Customer, show: false}> = new EventEmitter();
    modelForm: FormGroup;
    documentsType: DocumentType[] = [];
    subscriptions: Subscription[] = [];
    ubigees: Ubigee[];
    customers: Customer[] = [];

    constructor(
        private readonly customerService: CustomerService,
        private readonly messageService: MessageService,
        public fb: FormBuilder,
        private readonly documentTypeService: DocumentTypeService,
        private readonly ubiggeService: UbigeeService,
        private readonly personService: PersonService,
        private readonly configService: ConfigService,
    ) {
    }

    ngOnInit(): void {
        this.loadDocumentType();
        if (this.customer) {
            this.builderForm();
            this.modelToForm(this.customer)
            
        } else {
            this.builderForm();
        }
    }

    loadDocumentType() {
        this.documentsType = this.configService.documentsType;
    }

    builderForm() {
        const documentType = this.documentsType.filter(it => it.name == 'DNI')[0];
        this.modelForm = this.fb.group({
            name: [{value:null, disabled: true}, []],
            fatherLastName: [ {value:null, disabled: true}, []],
            motherLastName: [ {value:null, disabled: true}, []],
            businessName: [ {value:null, disabled: true}, []],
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
                if (!documentType) return;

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

    searchPerson() {
        if (this.documentNumber.errors) {
            this.showMsg('error', 'Por favor, digite un número de documento válido.');
            return;
        }
        const documentType = this.documentType.value;
        const documentNumber = this.documentNumber.value;
        switch (documentType?.name) {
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
                    this.name.disable();
                    this.fatherLastName.disable();
                    this.motherLastName.disable();
                } else {
                    this.modelForm.patchValue({
                        name: null,
                        fatherLastName: null,
                        motherLastName: null,
                    });
                    this.name.enable();
                    this.fatherLastName.enable();
                    this.motherLastName.enable();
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

    filterCitiesByNombre(event: any) {
        const query = event.query;
        this.ubiggeService.findCity(query).subscribe(data => {
            this.ubigees = data;
        });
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
            const customerId = this.customer.id;
            this.customerService.save(this.customer).subscribe(customer => {
                this.hideDialog(customer);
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

    hideDialog(customer: Customer = null) {
        this._customer.emit({customer: customer, show: false});
    }

    formToModel(): void {
        if (!this.customer?.id) {
            this.customer = {};
        }
        
        this.customer.name = this.modelForm.getRawValue().name;
        this.customer.fatherLastName = this.modelForm.getRawValue().fatherLastName;
        this.customer.motherLastName = this.modelForm.getRawValue().motherLastName;
        this.customer.businessName = this.modelForm.getRawValue().businessName;
        this.customer.documentType = this.modelForm.value.documentType;
        this.customer.documentNumber = this.modelForm.value.documentNumber;
        this.customer.address = this.modelForm.getRawValue().address;
        this.customer.ubigee = this.modelForm.value.ubigee || null;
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
