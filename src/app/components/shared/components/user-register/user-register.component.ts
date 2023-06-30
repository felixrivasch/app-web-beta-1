import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { error } from 'console';
import { MessageService } from 'primeng/api';
import { AccessProfile } from 'src/app/model/access-profile';
import { Company } from 'src/app/model/company';
import { DocumentType } from 'src/app/model/document-type';
import { Sucursal } from 'src/app/model/sucursal';
import { User } from 'src/app/model/user';
import { UserRegister } from 'src/app/model/user-register';
import { AccessProfileService } from 'src/app/service/access-profile.service';
import { DocumentTypeService } from 'src/app/service/document-type.service';
import { SucursalService } from 'src/app/service/sucursal.service';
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

  constructor(private readonly fb: FormBuilder, private readonly messageService: MessageService,
              private readonly profileService: AccessProfileService,
              private readonly sucursalService: SucursalService,
              private readonly documentTypeService: DocumentTypeService) {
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
    }, {
        validators: [
            CustomValidators.documentNumber,
        ]
    });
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
    this.user.person.name = this.modelForm.value.name;
    this.user.person.fatherLastName = this.modelForm.value.fatherLastName;
    this.user.person.motherLastName = this.modelForm.value.motherLastName;
    this.user.person.email = this.modelForm.value.email;
    this.user.person.documentType = this.modelForm.value.documentType;
    this.user.person.cellphone = this.modelForm.value.cellphone;
    this.user.accessProfile = this.modelForm.value.accessProfile;
    this.user.person.documentNumber = this.modelForm.value.documentNumber;
    this.user.sucursals= this.modelForm.value.sucursals;
  }

  
  modelToForm(model: User): void {
    this.modelForm.patchValue({
        name: model.person.name,
        fatherLastName: model.person.fatherLastName,
        motherLastName: model.person.motherLastName,
        accessProfile: model.accessProfile,
        email: model.person.email,
        documentType: model.person.documentType,
        cellphone: model.person.cellphone,
        documentNumber: model.person.documentNumber,
        sucursals: model.sucursals
    });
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
    this.sucursalService.findAll().subscribe({
        next: (sucursales) => {
          this.listSucursal = sucursales;
        },
        error: (error) => {
          this.showMsg('error', 'Ocurrió un problema al cargar las sucursales');
        }
    });
  }

  loadSucursalesByIdCompany() {
    this.sucursalService.findByIdCompany(this.company.id).subscribe({
      next: (sucursales) => {
        this.listSucursal = sucursales;
      },
      error: (error) => {
        this.showMsg('error', 'Ocurrió un problema al cargar las sucursales');
      }
    })
  }

  loadDocumentType() {
    this.documentTypeService.findAll().subscribe({
        next: (documentTypes) => {
          this.documentsType = documentTypes;
        },
        error: (error) => {
          this.showMsg('warn', 'Ocurrió un problema al cargar los tipos de documento');
        }
    });
  }

  hideDialog() {
    this.outputUser.emit({user: null, show: false});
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
    console.log('this.modelForm: ', this.modelForm);
    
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
