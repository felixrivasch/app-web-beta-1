import { Component, OnInit } from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MessageService} from "primeng/api";
import {CompanyService} from "../../service/company.service";
import {Company} from "../../model/company";
import {Constants} from "../utilities/shared/constants";
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {CommercialItemService} from "../../service/commercial-item.service";
import {CommercialItem} from "../../model/commercial-item";
import {findIndexById} from "../utilities/shared/function";
import {UbigeeService} from "../../service/ubigee.service";
import {Ubigee} from "../../model/ubigee";
import {ModuleAccess} from "../../model/module-access";
import {ModuleAccessService} from "../../service/module-access.service";
import {log} from "util";
import { Observable, of } from 'rxjs';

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
            commercialItem: ['', [Validators.required]],
            ruc: ['', [ Validators.required, 
                        Validators.maxLength(11), Validators.minLength(11),
                        Validators.pattern(/^[0-9]+\.?[0-9]*$/)
                    ]
            ],
            active: [{value: false, disabled: true}, []],
            businessName: ['', [Validators.required, Validators.maxLength(150)]],
            companyName: ['', [Validators.required, Validators.maxLength(150)]],
            email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
            ubigee: [null, [Validators.required, Validators.maxLength(150)]],
            licenceItem: [{value: null, disabled: true}, []],
            address: ['', [Validators.required, Validators.maxLength(150)]],
            cellphone: [null, [ Validators.required,
                                Validators.minLength(7), Validators.maxLength(9),
                                Validators.pattern(/^[0-9]+\.?[0-9]*$/)
                            ]
            ],
            serviceStartDate: [new Date(), [Validators.required]],
            serviceEndDate: [new Date(), [  Validators.required]],
            accessModules: this.fb.array([], [Validators.required]),
        });
        this.initializeForm();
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
        this.modulesAccess.forEach(m => {
            m.permissions.forEach(per => {
                this.modelForm.addControl(`${per.id}`, this.fb.control(false, undefined));
            });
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
        this.company.accessModules = this.modelForm.value.accessModules;
        this.company.serviceStartDate = this.modelForm.value.serviceStartDate;
        this.company.serviceEndDate = this.modelForm.value.serviceEndDate;
    }

    modelToForm(model: Company): void {
        this.modelForm.patchValue({
            commercialItem: model.commercialItem,
            ruc: model.ruc,
            active: model.active || false,
            businessName: model.businessName,
            companyName: model.name,
            email: model.email,
            ubigee: model.ubigee,
            address: model.address,
            cellphone: model.cellphone,
            serviceStartDate: new Date(model.serviceStartDate),
            serviceEndDate: new Date(model.serviceEndDate)
        });

        model.accessModules.forEach(per => {
            const module = {};
            module[`${per.id}`] = true;
            this.modelForm.patchValue(module);
            const control = new FormControl(per, [Validators.required]);
            (<FormArray>this.modelForm.get('accessModules')).push(control);
        });
        
        this.getCity(model.ubigee);
    }



    loadModules(){
        this.moduleAccessService.findAll().subscribe((data: ModuleAccess[]) => {
                this.modulesAccess = data;
            console.log(data)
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
        this.builderForm();
        this.dialog = true;
    }

    edit(company: Company) {
        this.company = {...company};
        this.builderForm();
        this.modelForm.get('active').addValidators([Validators.required]);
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
        }, error => {
            const errorMessage =
                error.error.message !== undefined
                    ? error.error.message
                    : Constants.ERROR_MESSAGE;
            this.showMsg('error', errorMessage);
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

    isFromValid() {
        if (this.modelForm.invalid) {
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.')
            return;
        }
    }

    isValidField(field: string) {
        return  this.modelForm.controls[field].errors && 
                this.modelForm.controls[field].touched;
    }
    getFieldMessageError(field: string): string | null {
        if (!this.modelForm.controls[field]) return null;
        const errors = this.modelForm.controls[field].errors || {};
        for (const key of Object.keys(errors)) {
            switch(key) {
                case 'required':
                    return '*Este campo es requido';
                case 'minlength':
                    return `Mínimo ${ errors['minlength'].requiredLength } caracteres.`;
                case 'maxlength':
                    return `Máximo ${ errors['maxlength'].requiredLength } caracteres.`;
                case 'pattern':
                    return `Solo digite números`;
                case 'email':
                    return `Ingrese un email válido`;
                case 'min':
                    return `Debe ser mayor`;
                case 'max':
                    return `Debe ser menor`;
                default :
                    return null;
            }
        }
        return null;
    }
}
