import { Component, OnInit } from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {AccessProfile} from "../../model/access-profile";
import {Permission} from "../../model/permission";
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {Company} from "../../model/company";
import {Router} from "@angular/router";
import {CompanyService} from "../../service/company.service";
import {LocalStorageService} from "../../service/local-storage.service";
import {AccessProfileService} from "../../service/access-profile.service";
import {ModuleAccess} from "../../model/module-access";
import {ModuleAccessService} from "../../service/module-access.service";
import { CustomValidators } from 'src/app/validator/sync/custom-validators';
import { MessageValidators } from 'src/app/validator/message-validators';
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { AccessProfileExcel } from 'src/app/model/access-profile-excel';
import {Constants} from "../../utilities/constants";
import {TableLazyLoadEvent} from "primeng/table";

@Component({
  selector: 'app-access-profile',
  templateUrl: './access-profile.component.html',
  styleUrls: ['./access-profile.component.scss']
})
export class AccessProfileComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    cols: any[];
    listProfile: AccessProfile[] = [];
    profile: AccessProfile;
    dialog: boolean;
    submitted: boolean;
    //roles: Role[] = [];
    listRoles: string[] = [];
    token: any;
    authorities: string[] = [];
    //rolesAccess: Role[] = [];
    permissions: Permission[] = [];
    modulesAccess: ModuleAccess[] =[];
    modulesAccessOptions: ModuleAccess[] = [];
    modelForm: FormGroup;
    companies: Company[] = [];
    isSuperUser = false;
    isValidateForm = false;
    user: any =  this.localStorageService.get('user')['user'];
    companySelected: Company;
    items: MenuItem[];
    resumePermisions: string;

    constructor(private readonly accessProfileService: AccessProfileService, private readonly messageService: MessageService,
                private readonly confirmationService: ConfirmationService, private readonly router: Router,
               // private readonly permissionService: PermissionService,
                public fb: FormBuilder, private readonly companyService: CompanyService, private readonly localStorageService: LocalStorageService,
                private readonly moduleAccessService: ModuleAccessService,
                readonly excelExportService: ExcelExportService<AccessProfile, AccessProfileExcel>) { }

    ngOnInit(): void {
        // this.token = localStorage.getItem('userLogin');
        // const user = JSON.parse(this.token);
        // this.rolesAccess = user.roles;
        // this.rolesAccess.forEach(rol => {
        //   this.authorities.push(rol.name);
        // });
        // const exist = this.authorities.includes(RoleName[RoleName.ROLE_PERFIL]);
        // if (!exist) {
        //   this.router.navigate(['/main/forbidden']);
        // }

        this.loadModules();
        this.getItemTitle();
        this.cols = [
            { field: 'createdAt', header: 'Fecha de registro', width: '100px' },
            { field: 'name', header: 'Nombre', width: '100px' },
            { field: 'permissions', header: 'Permisos', width: '100px' },
            { field: 'company.name', header: 'Empresa', width: '100px' },
            { field: 'accion', header: '', width: '100px' }
        ];
    }

    getResumePermisions (permissions: Permission[]) {
        let resumePermisions = '';
        permissions.filter((value, index) => index <=5).map(permission => {
            resumePermisions = `${resumePermisions} <strong> * </strong> ${permission.code}`;
        });

        return permissions.length <= 5 ? resumePermisions : `${resumePermisions} <strong>. . .</strong>`;
    }

    getItemTitle(){
        this.items = [
            {label: 'Perfiles de Acceso', icon: 'pi pi-fw pi-unlock'},
        ];
    }

    loadModules() {
        this.moduleAccessService.findByCompany().subscribe((data: ModuleAccess[]) => {
                this.modulesAccess = data;
                this.modulesAccess.forEach(m => {
                    if (m.name.endsWith('Super usuario')) {
                        this.isSuperUser = true;
                        this.loadCompanies();
                    }
                });
                this.builderForm();
            },
            error => {
                this.modulesAccess = [];
                const errorMessage =
                    error.message !== undefined
                        ? error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            });
    }

    loadCompanies() {
        this.companies = [];
        this.companyService.findAll().subscribe((data: Company[]) => {
            this.companies = data;
        }, error => {
            this.companies = [];
            const errorMessage =
                error.message !== undefined
                    ? error.message
                    : Constants.ERROR_MESSAGE;
            this.showMsg('error', errorMessage);
        });
    }

    builderForm() {
        this.modelForm = this.fb.group({
            name: ['', [Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150)]],
            route: [null, [Validators.required]],
            permissions: this.fb.array([], []),
        });
        this.initializeForm();
    }

    initializeForm() {
        const personalData = 'Datos personales';
        this.modulesAccess = this.modulesAccess.filter(m => m.name != personalData);
        this.modulesAccess.forEach(m => {
            m.permissions.forEach(per => {
                this.modelForm.addControl(`${per.id}`, this.fb.control(false, []));
            });
        });
    }


    get perfil() {
        return this.modelForm.get('profile');
    }

    get company() {
        return this.modelForm.get('company');
    }

    get permission() {
        return this.modelForm.get('permissions') as FormArray;
    }

    modelToForm(model: AccessProfile): void {
        this.builderForm();
        this.initialValidateArrayModules(model.permissions);
        const module = this.modulesAccess.filter(p=> p.route === model.route)[0];
        this.modelForm.patchValue({
            name: model.name,
            route: module,
        });
        model.permissions.forEach(per => {
            const permiso = {};
            permiso[`${per.id}`] = true;
            this.modelForm.patchValue(permiso);
        });
    }

    formToModel(): void {
        if (!this.profile) {
            this.profile = {};
        }
        this.profile.name = this.modelForm.value.name;
        this.profile.route = this.modelForm.value.route.route;
        const reducer = (a1: any, a2: any) => a1.concat(a2);
        const permissions: Permission[] = [];
        this.modulesAccess.map(m => m.permissions).reduce(reducer).forEach(per => {
            if (this.modelForm.get(`${per.id}`).value) {
                permissions.push(per);
            }
        });

        this.profile.permissions = permissions;
    }

    changeSelectorModule(m: ModuleAccess, e: any) {
        m.permissions.forEach(per => {
            const permiso = {};
            permiso[`${per.id}`] = e.checked;
            this.modelForm.patchValue(permiso);
        });

        if (e.checked) {
            const permisionSelected = this.modelForm.controls['permissions'].value.map((it:any) =>  it.id);
            m.permissions.forEach(per => {
                if (!permisionSelected.includes(per.id)) {
                    const control = new FormControl(per, [Validators.required]);
                    (<FormArray>this.modelForm.get('permissions')).push(control);
                }
            });
            this.addModuleOption(m);
        } else {
            m.permissions.forEach( per =>{
                const control = this.permission.controls.findIndex(it => it.value.id == per.id);
                this.permission.removeAt(control);
            })
            this.removeModuleOption(m);
        }
    }

    changePermisionSelector(m: Permission, e: any){
        if (e.checked) {
            const control = new FormControl(m, [Validators.required]);
            (<FormArray>this.modelForm.get('permissions')).push(control);
            this.addModuleOptionByPermission(m);
        } else {
            (<FormArray>this.modelForm.get('permissions')).controls
                .forEach((control, index)=> {
                    if (control.value.id == m.id){
                        const control = <FormArray>this.modelForm.controls['permissions'];
                        control.removeAt(index);
                    }
                })
            this.removeModuleOptionByPermission(m);
        }
    }

    addModuleOption(module: ModuleAccess) {
        if (!this.modulesAccessOptions.includes(module)) {
            this.modulesAccessOptions.push(module);
        }
    }
    removeModuleOption(module: ModuleAccess) {
        this.modulesAccessOptions = this.modulesAccessOptions
                                        .filter(modul => modul.route != module.route);
    }

    addModuleOptionByPermission(permision: Permission) {
        const moduleOption = this.modulesAccess.find(module => module.route == permision.route);
        if (permision.route && !this.modulesAccessOptions.includes(moduleOption)) {
            this.modulesAccessOptions.push(moduleOption);
        }
    }
    removeModuleOptionByPermission(permision: Permission) {
        if (permision.route) {
            this.modulesAccessOptions = this.modulesAccessOptions
                                            .filter(module => module.route != permision.route);
        }
    }

    loadLazy(event: TableLazyLoadEvent) {
        const params = [];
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

        if (this.user.profile === 'SUPER ADMINISTRADOR') {
            if (this.companySelected) {
                params.push(`companyId=${this.companySelected.id}`);
            }
        }else {
            params.push(`companyId=${this.user.idCompany}`);
        }
        this.listProfile = [];
        this.accessProfileService.findAllPage(params.join('&')).subscribe(data => {
                this.listProfile = data['content'];
                this.totalRecords = data['totalElements'];
            },error => {
                this.listProfile = [];
                const errorMessage =
                    error.message !== undefined
                        ? error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            });
    }

    edit(profile: AccessProfile) {
        this.profile = { ...profile };
        this.dialog = true;
        this.listRoles = [];
        this.modelToForm(profile);

    }

    hideDialog() {
        this.dialog = false;
        this.submitted = false;
        this.listRoles = [];
        this.modulesAccessOptions = [];
    }


    open() {
        this.builderForm();
        this.profile = {};
        this.submitted = false;
        this.dialog = true;
        this.listRoles = [];
    }

    delete(profile: AccessProfile) {
        this.confirmationService.confirm({
            message: `¿Está seguro de eliminar el perfil <strong>${profile.name}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.profile = {};
                this.accessProfileService.delete(profile.id).subscribe(() => {
                    this.showMsg('success', 'Se eliminó correctamente');
                    this.refreshTable();
                }, error => {
                    const errorMessage =
                        error.error.mensaje !== undefined
                            ? error.error.mensaje
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage);

                });
            }
        });
    }

    validateForm(): boolean {
        this.isValidateForm = false;
        if (this.isSuperUser) {
            if (this.profile.name !== undefined && this.profile.name !== '' && this.profile.company !== null) {
                this.isValidateForm = true;
            }
        } else {
            if (this.profile.name !== undefined && this.profile.name !== '') {
                this.isValidateForm = true;
            }
        }
        return this.isValidateForm;
    }

    isValidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
    }

    get isInvalidForm(): boolean {
        if (this.modelForm.invalid) {
            this.modelForm.markAllAsTouched();
            this.showMsg('warn', 'Por favor, ingrese los datos de forma correcta.')
        }
        return this.modelForm.invalid;
    }

    get isPristineForm(): boolean {
        if (this.modelForm.pristine) {
            this.showMsg('info', 'Por favor, edite al menos un campo.')
        }
        return this.modelForm.pristine;
    }
    save() {
        this.submitted = true;
        if(this.isInvalidForm) return;
        // if(this.isPristineForm) return;
        this.formToModel();
        this.accessProfileService.save(this.profile).subscribe(() => {
            this.showMsg('success', 'Se guardo correctamente');
            this.refreshTable();
            this.modulesAccessOptions = [];
            this.modelForm.reset();
            this.dialog = false;
        }, error => {
            const errorMessage =
                error.message !== undefined
                    ? error.message
                    : Constants.ERROR_MESSAGE;
            this.showMsg('error', errorMessage);
        });
        this.profile = {};

    }

    refreshTable() {
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    exportExcel(){
        const LoadDataRequest: LoadDataRequest<AccessProfile, AccessProfileExcel> = {
            service: this.accessProfileService,
            generalExcel: new AccessProfileExcel(),
            filterParams: [],
            rowsPerPage: 500,
            filename: 'Profiles',
            headerHeight: 21,
            // rowHeight: 100,
            tableColor: '4444a3',
            headerColor: 'FFFFFF',
            horizontalRowAlign: 'center',
            verticalRowAlign: 'middle'
        }
        this.excelExportService.exportExcel(LoadDataRequest);
    }

    search() {
        if (this.lazyLoadEvent) {
            this.lazyLoadEvent.first = 0;
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    showMsg(type: 'info'|'warn'|'error'|'success', msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Perfil', detail: msg });
    }

    initialValidateArrayModules(permissions: Permission[]) {
        this.modulesAccessOptions = [];
        let routesOptions = this.modulesAccessOptions.map(moduleAccess => moduleAccess.route);

        permissions.forEach(permission => {
            if (!routesOptions.includes(permission.route) && permission.route) {
                const moduleOption = this.modulesAccess.filter(moduleAccess => moduleAccess.route == permission.route);
              this.modulesAccessOptions = this.modulesAccessOptions.concat(moduleOption);
            }
        });
    }


}
