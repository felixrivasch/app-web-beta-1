import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService, PrimeNGConfig } from 'primeng/api';
import { FileUpload } from 'primeng/fileupload';
import { CONTAINER } from 'src/app/enum/storage.enum';
import { DocumentType } from 'src/app/model/document-type';
import { LoginResponse } from 'src/app/model/login-response';
import { Person } from 'src/app/model/person';
import { Ubigee } from 'src/app/model/ubigee';
import { User } from 'src/app/model/user';
import { DocumentTypeService } from 'src/app/service/document-type.service';
import { FileService } from 'src/app/service/file.service';
import { LocalStorageService } from 'src/app/service/local-storage.service';
import { PersonService } from 'src/app/service/person.service';
import { UbigeeService } from 'src/app/service/ubigee.service';
import { UserService } from 'src/app/service/user.service';
import { Constants } from 'src/app/utilities/constants';
import { MessageValidators } from 'src/app/validator/message-validators';
import { CustomValidators } from 'src/app/validator/sync/custom-validators';
import * as moment from 'moment-timezone';
import { TranslateService } from '@ngx-translate/core';
import { ConfigService } from 'src/app/service/config.service';

@Component({
    selector: 'app-person-setting',
    templateUrl: './person-setting.component.html',
    styleUrls: ['./person-setting.component.scss']
})
export class PersonSettingComponent implements OnInit {

    personForm: FormGroup;
    documentTypes: DocumentType[] = [];
    ubigees: Ubigee[] = [];
    person: User;
    uploadedFiles: any[] = [];
    @ViewChild('fileUploadPhoto') fileUploadPhoto: FileUpload;

    constructor(private readonly fb: FormBuilder,
        private readonly documentTypeService: DocumentTypeService,
        private readonly messageService: MessageService,
        private readonly ubiggeService: UbigeeService,
        private readonly userService: UserService,
        private readonly personService: PersonService,
        private readonly localStorageService: LocalStorageService,
        private readonly fileService: FileService,
        private readonly translateService: TranslateService,
        private readonly config: PrimeNGConfig,
        private readonly configService: ConfigService,
    ) {

    }

    ngOnInit(): void {
        this.translate('es');
        this.builderForm();
        this.loadDocumentType();
        this.findUserById();
    }

    builderForm() {
        this.personForm = this.fb.group({
            name: [{value: null, disabled: true}, [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            fatherLastName: [{value: null, disabled: true}, [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            motherLastName: [{value: null, disabled: true}, [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            birthDate: [null, []],
            documentType: [{value: null, disabled: true}, [Validators.required]],
            documentNumber: [{value: null, disabled: true}, [Validators.required, CustomValidators.number, CustomValidators.dni]],
            ubigee: [null, []],
            address: [null, []],
            email: [null, [Validators.required, CustomValidators.email]],
            urlPhoto: [{value: null, disabled: true}, []],
        }, {
            validators: [
                CustomValidators.documentNumber,
            ]
        });
    }

    loadDocumentType() {
        this.documentTypes = this.configService.documentsType;
    }

    get userId() {
        const user = this.localStorageService.get('user') as LoginResponse;
        return user.user.id;
    }

    findUserById() {
        this.userService.findById(this.userId).subscribe({
            next: (person) => {
                this.person = person;
                this.modelToForm(person);
            }
        })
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
                    this.personForm.patchValue({
                        ubigee: data
                    });
                }

            }
        );

    }

    modelToForm(person: User){
        // const birthDate = moment(person.birthDate).tz('America/Lima').format();
        this.personForm.patchValue({
            name: person.name,
            fatherLastName: person.fatherLastName,
            motherLastName: person.motherLastName,
            // birthDate: new Date(birthDate),
            documentType: person.documentType,
            documentNumber: person.documentNumber,
            ubigee: person.ubigee,
            address: person.address,
            email: person.email,
            urlPhoto: person.urlPhoto,
        });
        this.getCity(person.ubigee);
    }

    formToModel(form: FormGroup) {
        this.person.name = this.personForm.value.name;
        this.person.fatherLastName = this.personForm.value.fatherLastName;
        this.person.motherLastName = this.personForm.value.motherLastName;
        // this.person.birthDate = this.personForm.value.birthDate;
        this.person.documentType = this.personForm.value.documentType;
        this.person.documentNumber = this.personForm.value.documentNumber;
        this.person.ubigee = this.personForm.value.ubigee;
        this.person.address = this.personForm.value.address;
        this.person.email = this.personForm.value.email;
        this.person.urlPhoto = this.personForm.getRawValue().urlPhoto;
    }

    filterCitiesByNombre(event: any) {
        const query = event.query;
        this.ubiggeService.findCity(query).subscribe(data => {
            this.ubigees = data;
        });
    }

    get isInvalidForm(): boolean {
        if (this.personForm.invalid) {
            this.personForm.markAllAsTouched();
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.')
        }
        return this.personForm.invalid;
    }

    get isPristineForm(): boolean {
        if (this.personForm.pristine) {
            this.showMsg('info', 'Por favor, edite al menos un campo.')
        }
        return this.personForm.pristine;
    }

    update() {
        if(this.isInvalidForm) return;
        // if(this.isPristineForm) return;
        this.formToModel(this.personForm);
        this.userService.updatePersonalInfo(this.person).subscribe({
            next: (person) => {
                this.modelToForm(person);
                this.showMsg('success', 'Registro actualizado');
            },
            error: (error: any) => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        });
    }

    cancel() {
        this.findUserById();
    }

    isValidField(field: string | number) {
        return MessageValidators.show(this.personForm, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.personForm, field);
    }

    onUpload(event: any) {
        for(let file of event.files) {
            const formData = new FormData();
            formData.append('file', file, file.name);
           this.fileService.getUrlImage(formData, CONTAINER.USERS).subscribe({
               next: urlPhoto => {
                    this.fileService.userPhoto = urlPhoto
                    let user = this.localStorageService.get('user') as LoginResponse;
                    user.user.urlPhoto = urlPhoto;
                    this.localStorageService.set('user', user);
                    this.personForm.get('urlPhoto').setValue(urlPhoto);
                    this.showMsg('info', 'Imagen cargada correctamente');
                    event = null;
                    this.uploadedFiles = [];
                    this.fileUploadPhoto.clear();
               }, error: error => {
                   const errorMessage =
                       error.error.message !== undefined
                           ? error.error.message
                           : Constants.ERROR_MESSAGE;
                   this.showMsg('error', errorMessage);
               }
           })
        }
    }

    showMsg(type: 'info' | 'warn' | 'error' | 'success', msg: string) {
        this.messageService.add({ key: 'tstPersonUpdate', severity: type, summary: 'Actualización de Perfil', detail: msg });
    }

    translate(lang: string) {
        this.translateService.use(lang);
        this.translateService.get('calendar').subscribe(res => this.config.setTranslation(res));
    }
}
