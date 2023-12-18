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
    this.builderForm();
  }

  ngOnInit(): void {
    // this.loadSucursales();
    this.loadDocumentType();
    this.setInputUserCompany();
  }

  builderForm() {
    this.modelForm = this.fb.group({
        accessProfile: [null, [Validators.required]],
        name: ['', [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
        fatherLastName: ['', [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
        motherLastName: ['', [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
        email: ['', [Validators.email, CustomValidators.email, Validators.maxLength(150)]],
        cellphone: [null, [Validators.required, CustomValidators.number, CustomValidators.phone]],
        documentType: [null, [Validators.required]],
        documentNumber: [null, [Validators.required, CustomValidators.number, CustomValidators.dni]],
        active: [false, [Validators.required]],
        sucursals: [[], [Validators.required]],
        ubigee: [[], [Validators.required]],
        address: [[], []],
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
    get businessName() {
        return this.modelForm.get('businessName');
    }
    
  setInputUserCompany() {
    if (this.company) {
      this.user = {...UserRegister.initialize(), company: {}}
      this.user.company = this.company
      this.loadProfilesByIdCompany();
      this.loadSucursalesByIdCompany();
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
    const person: Person = {
        name: this.modelForm.value.name,
        fatherLastName: this.modelForm.value.fatherLastName,
        motherLastName: this.modelForm.value.motherLastName,
        documentType: this.modelForm.value.documentType,
        documentNumber: this.modelForm.value.documentNumber,
        ubigee: this.modelForm.value.ubigee,
        address: this.modelForm.value.address,
    };
    this.user.person = person;    
    this.user.accessProfile = this.modelForm.value.accessProfile;
    this.user.sucursals= this.modelForm.value.sucursals;
    this.user.email = this.modelForm.value.email;
    this.user.person.email = this.modelForm.value.email;
    this.user.cellphone = this.modelForm.value.cellphone;
  }

  
  modelToForm(model: User): void {
    this.modelForm.patchValue({
        name: model.person.name,
        fatherLastName: model.person.fatherLastName,
        motherLastName: model.person.motherLastName,
        accessProfile: model.accessProfile,
        documentType: model.person.documentType,
        documentNumber: model.person.documentNumber,
        sucursals: model.sucursals,
        address: model.person.address,
        email: model.email,
        cellphone: model.cellphone,
        ubigee: model.person.ubigee,
    });
    this.getCity(model.person.ubigee);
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
    this.profileService.findAll().subscribe({
        next: (profiles) => {
          this.listProfile = profiles;
        },
        error: (error) => {
          this.listProfile = [];
          this.showMsg('error', 'Ocurrió un problema al cargar las perfiles');
        }
    });
  }

  loadProfilesByIdCompany() {
    this.profileService.findByIdCompany(this.company.id).subscribe({
      next: (profiles) => {
        this.listProfile = profiles;
      },
      error: (error) => {
        this.listProfile = [];
        this.showMsg('error', 'Ocurrió un problema al cargar los perfiles');
      }
    })
  }

  loadSucursales() {
    // this.sucursalService.findAll().subscribe({
    //     next: (sucursales) => {
    //       this.listSucursal = sucursales;
    //     },
    //     error: (error) => {
    //       this.showMsg('error', 'Ocurrió un problema al cargar las sucursales');
    //     }
    // });
    this.listSucursal = this.configService.sucursals;
  }

  loadSucursalesByIdCompany() {
    // this.sucursalService.findByIdCompany(this.company.id).subscribe({
    //   next: (sucursales) => {
    //     this.listSucursal = sucursales;
    //   },
    //   error: (error) => {
    //     this.showMsg('error', 'Ocurrió un problema al cargar las sucursales');
    //   }
    // })
    this.listSucursal = this.configService.sucursalsByIdCompany;
  }

  loadDocumentType() {
    // this.configService.changeDocumentsType.subscribe({
    //     next: (documentTypes) => {
    //       this.documentsType = documentTypes;
    //     },
    //     error: (error) => {
    //       this.showMsg('warn', 'Ocurrió un problema al cargar los tipos de documento');
    //     }
    // });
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
