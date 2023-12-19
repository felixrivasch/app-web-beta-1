import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { error } from 'console';
import { MessageService } from 'primeng/api';
import { AccessProfile } from 'src/app/model/access-profile';
import { Company } from 'src/app/model/company';
import { DocumentType } from 'src/app/model/document-type';
import { Person } from 'src/app/model/person';
import { Reniec } from 'src/app/model/reniec';
import { Sucursal } from 'src/app/model/sucursal';
import { Ubigee } from 'src/app/model/ubigee';
import { User } from 'src/app/model/user';
import { UserRegister } from 'src/app/model/user-register';
import { AccessProfileService } from 'src/app/service/access-profile.service';
import { ConfigService } from 'src/app/service/config.service';
import { DocumentTypeService } from 'src/app/service/document-type.service';
import { PersonService } from 'src/app/service/person.service';
import { SucursalService } from 'src/app/service/sucursal.service';
import { UbigeeService } from 'src/app/service/ubigee.service';
import { MessageValidators } from 'src/app/validator/message-validators';
import { CustomValidators } from 'src/app/validator/sync/custom-validators';

@Component({
  selector: 'app-user-register',
  templateUrl: './user-register.component.html',
  styleUrls: ['./user-register.component.scss']
})
export class UserRegisterComponent implements OnInit {

  modelForm: FormGroup;
  listProfile: AccessProfile[] = [];
  listSucursal: Sucursal[] = [];
  documentsType: DocumentType[] = [];
  @Input() user: User | UserRegister;
  @Input() dialog: boolean = false;
  @Input() company: Company;
  @Output() outputUser: EventEmitter<{user: User | UserRegister, show: boolean}> = new EventEmitter();
  ubigees: Ubigee[] = [];

  constructor(private readonly fb: FormBuilder, private readonly messageService: MessageService,
              private readonly profileService: AccessProfileService,
              private readonly sucursalService: SucursalService,
              private readonly documentTypeService: DocumentTypeService,
              private readonly ubiggeService: UbigeeService,
              private readonly personService: PersonService,
              private readonly configService: ConfigService,
        ) {

  }

  ngOnInit(): void {
    // this.loadSucursales();
    this.loadDocumentType();
    this.builderForm();
    this.setInputUserCompany();
  }

  builderForm() {
    this.documentsType = this.documentsType.filter(it => it.name != 'RUC');
    const documentType = this.documentsType.filter(it => it.name == 'DNI')[0];
    this.modelForm = this.fb.group({
        accessProfile: [null, [Validators.required]],
        name: [null, [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
        fatherLastName: [null, [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
        motherLastName: [null, [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
        email: [null, [Validators.email, CustomValidators.email, Validators.maxLength(150)]],
        cellphone: [null, [CustomValidators.number, CustomValidators.phone]],
        documentType: [documentType, [Validators.required]],
        documentNumber: [null, [Validators.required, CustomValidators.number, CustomValidators.dni]],
        active: [false, [Validators.required]],
        sucursals: [null, [Validators.required]],
        ubigee: [null, []],
        address: [null, []],
    }, {
        validators: [
            CustomValidators.documentNumber,
        ]
    });
  }
    get name() {
        return this.modelForm.get('name');
    }
    get documentType() {
        return this.modelForm.get('documentType');
    }
    get documentNumber() {
        return this.modelForm.get('documentNumber');
    }
    get fatherLastName() {
        return this.modelForm.get('fatherLastName');
    }
    get motherLastName() {
        return this.modelForm.get('motherLastName');
    }
    
  setInputUserCompany() {
    if (this.company) {
      this.user = {...UserRegister.initialize(), company: {}}
      this.user.company = this.company
      this.loadProfilesByIdCompany(this.company.id);
      this.loadSucursalesByIdCompany(this.company.id);
    } else {
      if (this.user) {
        this.modelToForm(this.user);
      } else {
        this.user = User.initialize();
      }
      this.loadProfiles();
      this.loadSucursales();
    }
  }

  formToModel(): void {
    this.user.name = this.modelForm.getRawValue().name,
    this.user.fatherLastName = this.modelForm.getRawValue().fatherLastName,
    this.user.motherLastName = this.modelForm.getRawValue().motherLastName,
    this.user.documentType = this.modelForm.value.documentType,
    this.user.documentNumber = this.modelForm.value.documentNumber,
    this.user.ubigee = this.modelForm.value.ubigee,
    this.user.address = this.modelForm.value.address,
    this.user.accessProfile = this.modelForm.value.accessProfile;
    this.user.sucursals= this.modelForm.value.sucursals;
    this.user.email = this.modelForm.value.email;
    this.user.cellphone = this.modelForm.value.cellphone;
  }

  
  modelToForm(model: User): void {
    this.modelForm.patchValue({
        accessProfile: model.accessProfile,
        sucursals: model.sucursals,
        email: model.email,
        cellphone: model.cellphone,
        name: model.name,
        fatherLastName: model.fatherLastName,
        motherLastName: model.motherLastName,
        documentType: model.documentType,
        documentNumber: model.documentNumber,
        ubigee: model.ubigee,
        address: model.address,
        sucursal: model.sucursals,
    });
    this.getCity(model.ubigee);
  }

    getCity(ubigeo: Ubigee) {
        if (!ubigeo) return;
        const params = [
            `departmentCode=${ubigeo.departmentCode}`,
            `provinceCode=${ubigeo.provinceCode}`,
            `districtCode=${ubigeo.districtCode}`
        ];
        this.ubiggeService.getCity(params.join('&')).subscribe(
            ubigee => {
                if (ubigee != null) {
                    this.modelForm.patchValue({
                        ubigee: ubigee
                    });
                }
            }
        );
    }

    loadProfiles() {
        this.listProfile = this.configService.accessProfilesByCompany;
    }

    loadProfilesByIdCompany(idCompany: number) {
        this.profileService.findByIdCompany(idCompany).subscribe({
            next: (accessProfiles) => {
                this.listProfile = accessProfiles;
            },
            error: (error) => {
                this.showMsg('error', 'Ocurrió un problema al cargar los perfiles de acceso de la empresa');
            } 
        });
    }

    loadSucursales() {
        this.listSucursal = this.configService.sucursalsByCompany;
    }

    loadSucursalesByIdCompany(idCompany: number) {
        this.sucursalService.findByIdCompany(idCompany).subscribe({
            next: (sucursals) => {
                this.listSucursal = sucursals;
            },
            error: (error) => {
                this.showMsg('error', 'Ocurrió un problema al cargar las sucursales de la empresa');
            } 
        });
    }

  loadDocumentType() {
    this.documentsType = this.configService.documentsType;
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
                this.modelForm.updateValueAndValidity();
                this.findByRucNumber(documentNumber);
                break;
            default:
                this.name.addValidators([Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]);
                this.fatherLastName.addValidators([Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]);
                this.motherLastName.addValidators([Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]);
                this.modelForm.updateValueAndValidity();
                this.findByDniOrCeNumber(documentType.name, documentNumber);
                break;
        }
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

  hideDialog() {
    this.outputUser.emit({user: null, show: false});
  }

    filterCitiesByNombre(event: any) {
        const query = event.query;
        this.ubiggeService.findCity(query).subscribe(data => {
            this.ubigees = data;
        });
    }

  showMsg(type: 'info'|'warn'|'error'|'success', msg: string) {
    this.messageService.add({ key: 'tst', severity: type, summary: 'Empresa', detail: msg });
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

  userOutput() {
    if(this.isInvalidForm) return;
    if(this.isPristineForm) return;
    this.formToModel();
    this.outputUser.emit({user: this.user, show: false});
  }

  isValidField(field: string | number) {
    return  MessageValidators.show(this.modelForm, field);
  }

  getFieldMessageError(field: string | number): string | null {
      return MessageValidators.message(this.modelForm, field);
  }
}
