import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService, PrimeNGConfig, SelectItem} from "primeng/api";
import {CompanyService} from "../../service/company.service";
import {Company} from "../../model/company";
import {Constants} from "../utilities/shared/constants";
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {CommercialItemService} from "../../service/commercial-item.service";
import {CommercialItem} from "../../model/commercial-item";
import {findIndexById, isJson} from "../utilities/shared/function";
import {UbigeeService} from "../../service/ubigee.service";
import {Ubigee} from "../../model/ubigee";
import {ModuleAccess} from "../../model/module-access";
import {ModuleAccessService} from "../../service/module-access.service";
import { HttpErrorResponse } from '@angular/common/http';
import { CustomValidators } from 'src/app/validator/sync/custom-validators';
import { MessageValidators } from 'src/app/validator/message-validators';
import { AsyncValidators } from 'src/app/validator/async/async-validators';
import { User } from 'src/app/model/user';
import { UserRegister } from 'src/app/model/user-register';
import {TranslateService} from "@ngx-translate/core";
import {Table} from "primeng/table";
import {DatePipe} from "@angular/common";
import {subtractDaysFromDate} from "../utilities/shared/dateUtil";
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { CompanyExcel } from 'src/app/model/company-excel';

@Component({
  selector: 'app-company',
  templateUrl: './company.component.html',
  styleUrls: ['./company.component.scss']
})
export class CompanyComponent implements OnInit {

    totalRecords: number | undefined;
    perPage = 10;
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
    nameCompany: string | undefined;
    isVisible: boolean = false;
    userForm: FormGroup;
    sexItems: any[] = [];
    licenceOptions: any[] = [];
    userDialog: boolean = false;
    userCompany: Company;
    items: MenuItem[];
    states:SelectItem[] = [
        {label: 'ACTIVO', value: 'true'},
        {label: 'INACTIVO', value: 'false'},
    ]
    formSearch: FormGroup;
    @ViewChild('dt1') pTable: Table;

    constructor(private readonly companyService: CompanyService, private fb: FormBuilder, private commercialItemService: CommercialItemService,
              private readonly messageService: MessageService, private readonly confirmationService: ConfirmationService,
              private readonly ubiggeService: UbigeeService, private moduleAccessService: ModuleAccessService,
                private readonly translateService: TranslateService, private readonly config: PrimeNGConfig,
                readonly excelExportService: ExcelExportService<Company, CompanyExcel>,
                private readonly datepipe: DatePipe) { }

    ngOnInit(): void {
        this.loadCommercialItem();
        this.loadModules();
        this.buildColsTable();
        this.translate('es');
        this.getItemTitle();
        this.buildFormSearch();
    }

    getItemTitle(){
        this.items = [
            {label: 'Empresas', icon: 'pi pi-fw pi-building'},
        ];
    }

    buildColsTable() {
        this.cols = [
            { field: 'actions', header: '#', width: '20px', minWidth: '5rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '10rem', minWidth: '8rem' },
            { field: 'name', header: 'Razon social', width: '10rem', minWidth: '8rem' },
            { field: 'ruc', header: 'RUC', width: '8rem', minWidth: '8rem' },
            { field: 'ubigee', header: 'Ciudad', width: '9rem', minWidth: '7rem' },
            { field: 'address', header: 'Dirección', width: '13rem', minWidth: '10rem' },
            { field: 'serviceEndDate', header: 'Periodo de vigencia', width: '14rem', minWidth: '8rem' },
            { field: 'active', header: 'Estado', width: '6rem', minWidth: '5rem' },
            { field: 'actions', header: '', width: '8rem', minWidth: '6rem' }
        ];
    }

    builderForm() {
        this.modelForm = this.fb.group({
            commercialItem: [ '', [ Validators.required ] ],
            ruc:            [ '', [ Validators.required, CustomValidators.number, CustomValidators.ruc ], [ AsyncValidators.ruc ] ],
            active:         [ {value: false, disabled: false}, [] ],
            trialMode:      [ {value: false, disabled: false}, [] ],
            businessName:   [ '', [ Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150) ] ],
            companyName:    [ '', [ Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150) ] ],
            email:          [ '', [ Validators.required, Validators.email, CustomValidators.email, Validators.maxLength(150) ] ],
            ubigee:         [ '', [ Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150) ] ],
            licenceItem:    [ {value: null, disabled: true}, [] ],
            address:        [ '', [ Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150) ] ],
            cellphone:      [ '', [ Validators.required, CustomValidators.number, CustomValidators.phone ] ],
            serviceStartDate:   [ new Date(), [ Validators.required ] ],
            serviceEndDate:     [ new Date(), [ Validators.required ] ],
            accessModules: this.fb.array( [], [ Validators.required ] ),
        });
    }

    buildFormSearch() {
        this.formSearch = this.fb.group({
            ruc: [null, []],
            name: [null, []],
            active: [null, []],
            dateFrom: [null, []],
            serviceEndDate: [null, []]
        })
    }

    get rucSearch() {
        return this.formSearch.get('ruc');
    }

    get nameSearch() {
        return this.formSearch.get('name');
    }

    get dateSearch() {
        return this.formSearch.get('dateFrom');
    }

    get activeSearch() {
        return this.formSearch.get('active');
    }

    get serviceEndDateSearch() {
        return this.formSearch.get('serviceEndDate');
    }

    initializeFormMudules() {
        const modulesRequired: string[] = ['Usuarios', 'Perfiles', 'Sucursal'];
        this.modulesAccess.forEach(per => {
            let control: FormControl;
            if (modulesRequired.includes(per.name)) {
                control = this.fb.control({value: null, disabled: false}, [Validators.required]);
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            } else if(per.name == 'Empresa') {
                control = this.fb.control({value: null, disabled: true}, [Validators.required]);
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            } else {
                control = this.fb.control({value: null, disabled: false}, []);;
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

        this.modulesAccess.forEach(moduleAccess => {
            let control: FormControl;
            if (accessModulesNames.includes(moduleAccess.name) && accessModulesNamesRequired.includes(moduleAccess.name)) {
                control = this.fb.control({value: moduleAccess, disabled: false}, [Validators.required]);
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            } else if (accessModulesNames.includes(moduleAccess.name) && !accessModulesNamesRequired.includes(moduleAccess.name)) {
                control = this.fb.control({value: moduleAccess, disabled: false}, []);
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            } else if (!accessModulesNames.includes(moduleAccess.name) && accessModulesNamesRequired.includes(moduleAccess.name)) {
                control = this.fb.control({value: null, disabled: false}, [Validators.required]);
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            } else if (moduleAccess.name == 'Empresa') {
                control = this.fb.control({value: null, disabled: true}, []);
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            } else {
                control = this.fb.control({value: null, disabled: false}, []);
                (<FormArray>this.modelForm.get('accessModules')).push(control);
            }
        })

        this.getCity(model.ubigee);
    }

    loadModules(){
        this.moduleAccessService.findAll().subscribe((data: ModuleAccess[]) => {
                this.modulesAccess = data;
            }, error => {
                this.modulesAccess = [];
                const errorMessage =
                    error.message !== undefined
                        ? error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            });
    }

    loadCommercialItem() {
        this.commercialItemService.findAll().subscribe((data: CommercialItem[]) => {
            this.commercialItems = data;
        });
    }

    loadLazy(event: LazyLoadEvent) {
        let params = [];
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

        params = params.concat(this.filterParams);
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
                this.showMsg('error', errorMessage);
            });
    }

    get filterParams(): string[] {
        const params = [];
        if (this.dateSearch.value !== null && this.dateSearch.value.length > 0) {
            let dateFrom = this.datepipe.transform(this.dateSearch.value[0], 'dd-MM-yyyy');
            params.push(`date_from=${dateFrom}`);
            let dateTo = this.dateSearch.value[1] != null
                ? this.datepipe.transform(this.dateSearch.value[1], 'dd-MM-yyyy')
                : null;
            if (dateTo){
                params.push(`date_to=${dateTo}`);
            }
        }

        if (this.serviceEndDateSearch.value) {
            let serviceEndDateFrom = this.datepipe.transform(this.serviceEndDateSearch.value[0], 'dd-MM-yyyy');
            params.push(`service_end_date_from=${serviceEndDateFrom}`);
            let serviceEndDateTo = this.serviceEndDateSearch.value[1] != null
                ? this.datepipe.transform(this.serviceEndDateSearch.value[1], 'dd-MM-yyyy')
                : null;
            if (serviceEndDateTo){
                params.push(`service_end_date_to=${serviceEndDateTo}`);
            }
        }
        if (this.nameSearch.value){
            params.push(`name=${this.nameSearch.value}`);
        }
        if (this.rucSearch.value){
            params.push(`ruc=${this.rucSearch.value}`);
        }

        if (this.activeSearch.value){
            params.push(`active=${this.activeSearch.value.value}`);
        }
        return params;
    }

    hideDialog() {
        this.dialog = false;
        this.dialogModule = false;
    }

    open() {
        this.company = {};
        this.dialog = true;
        this.builderForm();
        this.initializeFormMudules();
    }

    edit(company: Company) {
        this.company = {...company};
        this.builderForm();
        // this.modelForm.controls['active'].enable({emitEvent:false});
        this.modelToForm(company);
        this.dialog = true;
    }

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
        if(this.isInvalidForm) return;
        if(this.isPristineForm) return;
        this.formToModel();
        const companyId = this.company.id;
        this.companyService.save(this.company).subscribe({
            next: (company) => {
                if (companyId){
                    this.showMsg('success', 'Se actualizó correctamente');
                    this.companies[findIndexById(company.id, this.companies)] = company;
                } else {
                    this.companies.push(company);
                    this.showMsg('success', 'Se registró correctamente');
                }
                this.dialog = false;
            },
            error: (error: HttpErrorResponse) => {
                let errorMessage = error.error.message;
                if (errorMessage != undefined) {
                    if (isJson(errorMessage)) {
                        errorMessage = JSON.parse(errorMessage);
                        errorMessage.forEach((message: any) => {
                            let key = Object.keys(message)[0];
                            this.showMsg('error', `${key} ${message[key]}`);
                        });
                        return;
                    }
                    this.showMsg('error', `${errorMessage}`);
                } else {
                    errorMessage = Constants.ERROR_MESSAGE;
                    this.showMsg('error', `${errorMessage}`);
                }
            }
        });

        this.companies = [...this.companies];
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



    refreshTable() {
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    search() {
        this.pTable.reset();
    }

    clearFilter() {
        this.buildFormSearch();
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

    isValidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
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

    showUserRegister(company: Company) {
        this.userDialog = true;
        this.userCompany = company
    }

    saveUser(outputUser: {user: User | UserRegister, show: boolean}) {
        if(!outputUser.user) {
            this.userDialog = outputUser.show;
            return;
        }
        this.companyService.saveUser(outputUser.user).subscribe({
            next: (user) => {
                this.showMsg('success', 'Usuario registrado correctamente.');
                this.userDialog = outputUser.show;
            },
            error: (error: HttpErrorResponse) => {
                let errorMessage = error.error.message;
                if (errorMessage != undefined) {
                    if (isJson(errorMessage)) {
                        errorMessage = JSON.parse(errorMessage);
                        errorMessage.forEach((message: any) => {
                            let key = Object.keys(message)[0];
                            this.showMsg('error', `${key} ${message[key]}`);
                        });
                        return;
                    }
                    this.showMsg('error', `${errorMessage}`);
                } else {
                    errorMessage = Constants.ERROR_MESSAGE;
                    this.showMsg('error', `${errorMessage}`);
                }
            }
        })
    }

    exportExcel() {
        const LoadDataRequest: LoadDataRequest<Company, CompanyExcel> = {
            service: this.companyService,
            generalExcel: new CompanyExcel(Company.initialize()),
            filterParams: this.filterParams,
            rowsPerPage: 500,
            filename: 'Company',
            headerColumns: CompanyExcel.headersName,
            columnsWidth: CompanyExcel.headersWidth,
            headerHeight: 21,
            rowHeight: 18,
            tableColor: '4444a3',
            headerColor: 'FFFFFF',
            horizontalRowAlign: 'center',
            verticalRowAlign: 'middle'
        }
        this.excelExportService.exportExcel(LoadDataRequest);
    }
    
    translate(lang: string) {
        this.translateService.use(lang);
        this.translateService.get('calendar').subscribe(res => this.config.setTranslation(res));

    }
}
