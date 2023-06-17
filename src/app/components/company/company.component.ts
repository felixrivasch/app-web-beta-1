import { Component, OnInit } from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MessageService} from "primeng/api";
import {CompanyService} from "../../service/company.service";
import {Company} from "../../model/company";
import {Constants} from "../utilities/shared/constants";
import {AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {CommercialItemService} from "../../service/commercial-item.service";
import {CommercialItem} from "../../model/commercial-item";
import {findIndexById} from "../utilities/shared/function";
import {UbigeeService} from "../../service/ubigee.service";
import {Ubigee} from "../../model/ubigee";
import {ModuleAccess} from "../../model/module-access";
import {ModuleAccessService} from "../../service/module-access.service";
import {log} from "util";
import { Observable, of } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-company',
  templateUrl: './company.component.html',
  styleUrls: ['./company.component.scss']
})
export class CompanyComponent implements OnInit {

    totalRecords: number | undefined;
    perPage = 20;
    lazyLoadEvent: LazyLoadEvent | undefined;
    cols: any[] = [];
    dialog: boolean = false;
    dialogModule: boolean = false;
    companies: Company[] = [];
    company: Company;
    modelForm: FormGroup;
    commercialItems: CommercialItem[] = [];
    ubigees: Ubigee[] = [];
    modulesAccess: ModuleAccess[] =[];
    modulesAccessSelected: ModuleAccess[] =[];
    // draggedModule: ModuleAccess;
    // selectedModules: ModuleAccess[] = [];
    nameCompany: string | undefined;
    isVisible: boolean = false;
    userForm: FormGroup;
    sexItems: any[] = [];
    licenceOptions: any[] = [];

    constructor(private readonly companyService: CompanyService, private fb: FormBuilder, private commercialItemService: CommercialItemService,
              private readonly messageService: MessageService, private readonly confirmationService: ConfirmationService,
              private readonly ubiggeService: UbigeeService, private moduleAccessService: ModuleAccessService) { }

    ngOnInit(): void {
        this.loadCommercialItem();
        this.loadModules();
        this.buildColsTable();
        this.builderUserForm();
    }

    buildColsTable() {
        this.cols = [
            { field: 'createdOn', header: 'Fecha registro', width: '10rem', minWidth: '8rem' },
            { field: 'name', header: 'Razon social', width: '10rem', minWidth: '8rem' },
            { field: 'ruc', header: 'RUC', width: '8rem', minWidth: '8rem' },
            { field: 'city', header: 'Ciudad', width: '9rem', minWidth: '7rem' },
            { field: 'address', header: 'Dirección', width: '13rem', minWidth: '10rem' },
            { field: 'periodOfValidity', header: 'Periodo de vigencia', width: '14rem', minWidth: '8rem' },
            { field: 'status', header: 'Estado', width: '6rem', minWidth: '5rem' },
            { field: 'actions', header: '', width: '8rem', minWidth: '6rem' }
        ];
    }

    builderForm() {
        this.modelForm = this.fb.group({
            // 1: [{value: true, disabled: true}],
            // 2: [{value: true, disabled: true}],
            // 3: [{value: true, disabled: true}],
            // 4: [{value: true, disabled: true}],
            commercialItem: ['', [Validators.required ] ],
            ruc: ['', [ Validators.required, this.validatorWhiteSpaces,
                        Validators.pattern(/^[1-9]\d*$/), this.ValidatorRuc
                    ]
            ],
            active:         [{value: false, disabled: false}],
            trialMode:          [{value: false, disabled: false}],
            businessName:   ['', [ Validators.required, this.validatorWhiteSpaces, Validators.maxLength(150) ] ],
            companyName:    ['', [ Validators.required, this.validatorWhiteSpaces, Validators.maxLength(150) ] ],
            email:          ['', [ Validators.required, Validators.email, Validators.maxLength(150) ] ],
            ubigee:         ['', [ Validators.required, this.validatorWhiteSpaces, Validators.maxLength(150) ] ],
            licenceItem:    [{value: null, disabled: true}, [ ] ],
            address:        ['', [ Validators.required, this.validatorWhiteSpaces, Validators.maxLength(150) ] ],
            cellphone:      ['', [ Validators.required, this.validatorWhiteSpaces,
                                   Validators.pattern(/^[1-9]\d*$/), this.ValidatorPhone]
            ],
            serviceStartDate: [new Date(), [ Validators.required ] ],
            serviceEndDate: [new Date(), [ Validators.required ] ],
            accessModules: this.fb.array([
               
            ], [ Validators.required]),
        });
        // this.initializeForm();
    }

    builderUserForm() {
        this.userForm = this.fb.group({
            firstname: [''],
            lastname: [''],
            dni: [''],
            email: [''],
            phone: [''],
            birthdate: [''],
            sex: ['']
        })
    }

    initializeForm() {
        // this.modulesAccess.forEach(m => {
        //     m.permissions.forEach(per => {
        //         this.modelForm.addControl(`${per.id}`, this.fb.control(false));
        //         if (per.id <= 4) {
        //             this.modelForm.get(`${per.id}`).setValue(true);
        //         } else {
        //             this.modelForm.get(`${per.id}`).setValue(false);
        //         }
        //     });
        // });

        // this.modulesAccess.forEach(per => {
        //     const module = {};
        //     module[`${per.id}`] = true;
        //     // this.modelForm.patchValue(module);
        //     let control: FormControl;
        //     if (per.id <= 4) {
        //         control = new FormControl({value: per, disabled: true}, [Validators.required]);;
        //     } else {
        //         control = new FormControl({value: null, disabled: false}, []);;
        //     }
        //     (<FormArray>this.modelForm.get('accessModules')).push(control);
        // });
        const modulesRequired: string[] = ['Usuarios', 'Perfiles', 'Sucursal'];
        this.modulesAccess.forEach(per => {
            const module = {};
            module[`${per.id}`] = true;
            // this.modelForm.patchValue(module);
            let control: FormControl;
            if (modulesRequired.includes(per.name)) {
                control = new FormControl({value: null, disabled: false}, [Validators.required]);;
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            } else if(per.name == 'Empresa') {
                control = new FormControl({value: null, disabled: true}, [Validators.required]);;
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            } else {
                control = new FormControl({value: null, disabled: false}, []);;
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            }
            
        });


    }

    formToModel(): void {
        this.company.commercialItem = this.modelForm.value.commercialItem;
        this.company.ruc = this.modelForm.value.ruc;
        this.company.businessName = this.modelForm.value.businessName;
        this.company.name = this.modelForm.value.companyName;
        this.company.email = this.modelForm.value.email;
        this.company.ubigee = this.modelForm.value.ubigee;
        this.company.address = this.modelForm.value.address;
        this.company.cellphone = this.modelForm.value.cellphone;

        this.company.accessModules = this.modelForm.value.accessModules.filter((modules:ModuleAccess) => modules != null);

        this.company.serviceStartDate = this.modelForm.value.serviceStartDate;
        this.company.serviceEndDate = this.modelForm.value.serviceEndDate;
        this.company.active = this.modelForm.get('active').value; //for disable field use get('')
        this.company.trialMode = this.modelForm.value.trialMode; //for enable field use can use value
        
        // this.company.active = this.modelForm.value.active;
    }

    modelToForm(model: Company): void {
        this.modelForm.patchValue({
            commercialItem: model.commercialItem,
            ruc: model.ruc,
            active: model.active,
            trialMode: model.trialMode,
            businessName: model.businessName,
            companyName: model.name,
            email: model.email,
            ubigee: model.ubigee,
            address: model.address,
            cellphone: model.cellphone,
            serviceStartDate: new Date(model.serviceStartDate),
            serviceEndDate: new Date(model.serviceEndDate)
        });

        const accessModulesNamesRequired: string[] = ['Usuarios', 'Perfiles', 'Sucursal'];
        const accessModulesNames = model.accessModules.map(module => module.name);

        this.modulesAccess.map(moduleAccess => {
            let control: FormControl;
            if (accessModulesNames.includes(moduleAccess.name) && accessModulesNamesRequired.includes(moduleAccess.name)) {
                control = new FormControl({value: moduleAccess, disabled: false}, [Validators.required]);
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            } else if (accessModulesNames.includes(moduleAccess.name) && !accessModulesNamesRequired.includes(moduleAccess.name)) {
                control = new FormControl({value: moduleAccess, disabled: false}, []);
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            } else if (!accessModulesNames.includes(moduleAccess.name) && accessModulesNamesRequired.includes(moduleAccess.name)) {
                control = new FormControl({value: null, disabled: false}, [Validators.required]);
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            } else if (moduleAccess.name == 'Empresa') {
                control = new FormControl({value: null, disabled: true}, []);
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            } else {
                control = new FormControl({value: null, disabled: false}, []);
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            }
        })

        // if (model.accessModules.includes(moduleAccess)) {
        //     control = new FormControl({value: moduleAccess, disabled: false}, [Validators.required]);
        //     (<FormArray>this.modelForm.get('accessModules')).push(control);
        // } else if (moduleAccess.name == 'Empresa') {
        //     control = new FormControl({value: null, disabled: true}, []);
        //     (<FormArray>this.modelForm.get('accessModules')).push(control);
        // } else {
        //     control = new FormControl({value: null, disabled: false}, []);
        //     (<FormArray>this.modelForm.get('accessModules')).push(control);
        // }

        this.getCity(model.ubigee);
    }

    loadModules(){
        this.moduleAccessService.findAll().subscribe((data: ModuleAccess[]) => {
                this.modulesAccess = data;
                //this.modulesAccessClone = data;
            }, error => {
                this.modulesAccess = [];
                const errorMessage =
                    error.message !== undefined
                        ? error.message
                        : Constants.ERROR_MESSAGE;
                console.log(errorMessage);
            });
    }

    loadCommercialItem() {
        this.commercialItemService.findAll().subscribe((data: CommercialItem[]) => {
            this.commercialItems = data;
        });
    }

    loadLazy(event: LazyLoadEvent) {
        const params = [];
        this.lazyLoadEvent = event;
        const pageNumber = event.first / this.perPage;

        params.push(`pageNumber=${pageNumber}`);
        params.push(`perPage=${this.perPage}`);

        if (event.sortOrder) {
            params.push(`sortOrder=${event.sortOrder}`);
        }
        if (event.sortField) {
            params.push(`sortField=${event.sortField}`);
        }

        this.companyService.findAllPage(params.join('&')).subscribe((data: Company[]) => {
                this.companies = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error => {
                this.companies = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                console.log(errorMessage);
            });
    }

    hideDialog() {
        this.dialog = false;
        this.dialogModule = false;
    }

    open() {
        this.company = {};
        this.dialog = true;
        this.builderForm();
        this.initializeForm();
    }

    edit(company: Company) {
        this.company = {...company};
        this.builderForm();
        // this.modelForm.controls['active'].enable({emitEvent:false});
        this.modelToForm(company);
        this.dialog = true;
    }

    // viewModules(company: Company) {
    //     this.nameCompany = company.name;
    //     this.company = {...company};
    //     this.selectedModules = [];
    //     this.modulesAccess = this.modulesAccessClone;
    //     console.log(company);
    //     if (this.company.accessModules.length > 0) {
    //         this.selectedModules = this.company.accessModules;
    //         const modules = [];
    //         let codes = [];
    //         codes =  this.selectedModules.map(m => {
    //             return m.id;
    //         });
    //         this.modulesAccess.map(m => {
    //             const existe = codes.includes(m.id);
    //             if (!existe){
    //                 modules.push(m);
    //             }
    //         });
    //         this.modulesAccess = modules;
    //     }
    //     this.dialogModule = true;
    //
    // }

    // dragStart(event, module: ModuleAccess) {
    //     this.draggedModule = module;
    // }
    //
    // dragEnd(event) {
    //     this.draggedModule = null;
    // }

    // drop(event) {
    //     if (this.draggedModule) {
    //         const draggedModuleIndex = this.findIndexModule(this.draggedModule);
    //         this.selectedModules = [...this.selectedModules, this.draggedModule];
    //         this.modulesAccess = this.modulesAccess.filter((val,i) => i !== draggedModuleIndex);
    //         this.draggedModule = null;
    //     }
    // }


    markLikeTouched(form: FormGroup) {
        Object.keys(form.controls).forEach(control => {
            form.controls[control].markAsDirty();
        });
    }

    trimAllControls() {
        const modelFromConst = this.modelForm;
        Object.keys(modelFromConst.controls).forEach(control => {
            if (modelFromConst.get(control).value instanceof String) {
                this.modelForm.get(control).setValue((modelFromConst.get(control).value).trim());
            }
        });
    }

    save() {
        if (this.modelForm.invalid) {
            this.modelForm.markAllAsTouched();
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.')
            return;
        }
        if (this.modelForm.pristine) {
            this.showMsg('info', 'Por favor, edite al menos un campo.')
            return;
        }

        this.formToModel();
        const companyId = this.company.id;
        this.companyService.save(this.company).subscribe((data: Company) => {
            if (companyId){
                this.companies[findIndexById(data.id, this.companies)] = data;
            } else {
                this.companies.push(data);
            }
            this.showMsg('success', 'Se guardo correctamente');
        }, (error: HttpErrorResponse) => {
            const errorMessage: {code: string, messages: {}[]} =
                error.error.message !== undefined
                    ? JSON.parse(error.error.message)
                    : Constants.ERROR_MESSAGE;
            if(errorMessage instanceof String) return;
            errorMessage.messages.forEach((message: any) => {
                let key = Object.keys(message)[0];
                this.showMsg('error', `${key} ${message[key]}`);
            });
        });

        this.companies = [...this.companies];
        this.dialog = false;
        this.dialogModule = false;
        this.company = {};
    }

    delete(company: Company) {
        this.confirmationService.confirm({
            message: 'Esta seguro de eliminar la Empresa '.concat(company.name).concat(' ?'),
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            key: 'deleteCompany',
            accept: () => {
                this.company = {};
                this.companyService.delete(company.id).subscribe(data => {
                    this.companies = this.companies.filter(val => val.id !== company.id);
                    this.showMsg('success', 'Se eliminó correctamente');
                }, error => {
                    const errorMessage =
                        error.error.message !== undefined
                            ? error.error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage);

                });
            }
        });
    }


    // findIndexModule(module: ModuleAccess) {
    //     let index = -1;
    //     for (let i = 0; i < this.modulesAccess.length; i++) {
    //         if (module.id === this.modulesAccess[i].id) {
    //             index = i;
    //             break;
    //         }
    //     }
    //     return index;
    // }


    refreshTable() {
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    search() {
        if (this.lazyLoadEvent) {
            this.lazyLoadEvent.first = 0;
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    showMsg(type: 'info'|'warn'|'error'|'success', msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Empresa', detail: msg });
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

    changeSelectorModule(m: ModuleAccess, e: any) {
        if (e.checked) {
            const control = new FormControl(m, [Validators.required]);
            (<FormArray>this.modelForm.get('accessModules')).push(control);
        } else {
            (<FormArray>this.modelForm.get('accessModules')).controls
                .forEach((control, index)=> {
                    if (control.value.id == m.id){
                        const control = <FormArray>this.modelForm.controls['accessModules'];
                        control.removeAt(index);
                    }
                })
        }
    }

    updateCompany() {
        
    }

    isValidField(field: string | number) {
        return  this.modelForm.controls[field].errors && 
                this.modelForm.controls[field].touched;
    }

    getFieldMessageError(field: string | number): string | null {
        if (!this.modelForm.controls[field]) return null;
        const errors = this.modelForm.controls[field].errors || {};
        for (const key of Object.keys(errors)) {
            switch(key) {
                case 'required':
                    return '*Este campo es requerido';
                case 'whiteSpaces':
                    return `*El campo no puede contener solo espacios`;
                case 'startWhiteSpace':
                    return `*El campo no puede iniciar con espacios`
                case 'pattern':
                    return `*Solo digite números`;
                case 'ruc':
                    return `*El Ruc debe inicar con 10 o 20`;
                case 'rucLength':
                    return `*El Ruc debe contener 11 dígitos`;
                case 'phoneLength':
                    return `*El celular debe tener 9 dígitos`;
                case 'cellphoneStart':
                    return `*El número de celular debe inicar con 9`;
                case 'minlength':
                    return `*Mínimo ${ errors['minlength'].requiredLength } caracteres.`;
                case 'maxlength':
                    return `*Máximo ${ errors['maxlength'].requiredLength } caracteres.`;
                case 'email':
                    return `*Ingrese un email válido`;
                default :
                    return null;
            }
        }
        return null;
    }

    get modulesArray(): FormArray {
        return <FormArray>this.modelForm.get('accessModules');
    }

    isValidFieldInArray(formArray: FormArray, index: number) {
        if (index >= 4) {
            return null;
        }
        return formArray.controls[index].errors &&
                formArray.controls[index].touched
    }

    validatorWhiteSpaces(control: FormControl) {
        const valueString = String(control.value);
        if (valueString.trim() == '') {
            return {
                whiteSpaces: 'Not enable full blank'
            }
        }
        if (control.value != valueString.trimStart()) {
            return {
                startWhiteSpace: 'Not enable start blank'
            }
        }
        return null;
    }
    
    ValidatorRuc(control: FormControl) {
        const isValidStart = control.value.startsWith(20) || control.value.startsWith(10);
        if(!isValidStart) {
            return {
                ruc: 'Should start with 10 or 20'
            }
        }
        if (control.value.length !== 11) {
            return {
                rucLength: 'Should have 11 digits'
            }
        }
        return null;
    }

    ValidatorPhone(control: FormControl) {
        const valueString = String(control.value);
        if(valueString.length != 9) {
            return {
                phoneLength: '9 digits'
            }
        }
        if (valueString.length == 9 && !valueString.startsWith('9')) {
            return {
                cellphoneStart: 'Should start with 9'
            }
        }
        return null;
    }

}
