import { Component, OnInit } from '@angular/core';
import {Sucursal} from "../../model/sucursal";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {SucursalService} from "../../service/sucursal.service";
import {UbigeeService} from "../../service/ubigee.service";
import {Ubigee} from "../../model/ubigee";
import { MessageValidators } from 'src/app/validator/message-validators';
import { CustomValidators } from 'src/app/validator/sync/custom-validators';
import { Company } from 'src/app/model/company';
import { CompanyService } from 'src/app/service/company.service';
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { SucursalExcel } from 'src/app/model/sucursal-excel';
import {Constants} from "../../utilities/constants";
import {findIndexById} from "../../utilities/function";
import {TableLazyLoadEvent} from "primeng/table";

@Component({
  selector: 'app-sucursal',
  templateUrl: './sucursal.component.html',
  styleUrls: ['./sucursal.component.scss']
})
export class SucursalComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    submitted: boolean;
    sucursales: Sucursal[] = [];
    sucursal: Sucursal;
    modelForm: FormGroup;
    cities: Ubigee[] = [];
    companies: Company[] = [];
    typeViaOptions: any[] = [];
    items: MenuItem[];

    constructor(private readonly sucursalService: SucursalService, private readonly messageService: MessageService,
                private readonly confirmationService: ConfirmationService, private readonly fb: FormBuilder,
                private readonly ubiggeService: UbigeeService, private readonly companyService: CompanyService,
                readonly excelExportService: ExcelExportService<Sucursal, SucursalExcel>) { }

    ngOnInit(): void {
        this.buildCols();
        this.initializeTypesVia();
        this.getCompanies();
        this.getItemTitle();
    }

    getItemTitle(){
        this.items = [
            {label: 'Sucursales', icon: 'pi pi-fw pi-home'},
        ];
    }

    buildCols() {
        this.cols = [
            { field: 'actions', header: '#', width: '20px', minWidth: '5rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '10rem', minWidth: '5rem' },
            { field: 'name', header: 'Nombre', width: '12rem', minWidth: '5rem' },
            { field: 'address', header: 'Dirección', width: '16rem', minWidth: '5rem' },
            { field: 'cellphone', header: 'Celular', width: '9rem', minWidth: '5rem' },
            { field: 'phone', header: 'Teléfono', width: '8rem', minWidth: '5rem' },
            { field: 'active', header: 'Estado', width: '8rem', minWidth: '5rem' },
            { field: 'actions', header: '', width: '7rem', minWidth: '4rem' },
        ];
    }

    filterCitiesByName(event: any) {
        const query = event.query;
        this.ubiggeService.findCity(query).subscribe(
            (cities) => {
                this.cities = cities;
            },
            (error) => {
                this.showMsg('error', 'Ocurrió un problema cargar las ciudades.');
            }
        );
    }
    getCompanies() {
        this.companyService.findAll().subscribe({
            next: (companies) => {
                this.companies = companies;
            },
            error: (error) => {
                this.showMsg('error', 'Ocurrió un problema cargar las empresas.');
            }
        })
    }

    initializeTypesVia() {
        this.typeViaOptions = [
            {name: 'Avenida', code:'avenida'},
            {name: 'Calle', code:'calle'},
            {name: 'Jirón', code:'jiron'},
            {name: 'Alameda', code:'alameda'}
        ]
    }
    get ubigee() {
        return this.modelForm.get('ubigee');
    }

    refreshTable() {
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    builderForm() {
        this.modelForm = this.fb.group({
            name:       [ '', [ Validators.required, Validators.maxLength(150) ] ],
            company:    [ {value: '', disabled: true}, [ Validators.required ] ],
            phone:      [ null, [ CustomValidators.number, Validators.maxLength(15) ] ],
            // createdAt:  [ new Date(), [ Validators.required ] ],
            active:     [ {value: false, disabled: false}, [Validators.required] ],
            cellphone:  [ null, [ CustomValidators.number, CustomValidators.phone ] ],
            address:    [ '', [ Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150) ] ],
            ubigee:     [ '', [ Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150) ] ],
            typeVia:    [ '', [ ] ],
            nameVia:    [ '', [ CustomValidators.whiteSpaces, Validators.maxLength(150) ] ],
            number:     [ '', [ CustomValidators.whiteSpaces, Validators.maxLength(150) ] ],
        });
    }

    formToModel(): void {
        this.sucursal.name = this.modelForm.value.name;
        this.sucursal.company = this.modelForm.value.company;
        this.sucursal.phone = this.modelForm.value.phone;
        // this.sucursal.createdAt = this.modelForm.value.createdAt;
        this.sucursal.active = this.modelForm.value.active;
        this.sucursal.cellphone = this.modelForm.value.cellphone;
        this.sucursal.address = this.modelForm.value.address;
        this.sucursal.ubigee = this.modelForm.value.ubigee;
        this.sucursal.typeVia = this.modelForm.value.typeVia;
        this.sucursal.nameVia = this.modelForm.value.nameVia;
        this.sucursal.number = this.modelForm.value.number;
    }

    modelToForm(model: Sucursal): void {
        this.modelForm.patchValue({
            name: model.name,
            company: model.company,
            phone: model.phone,
            // createdAt: model.createdAt,
            active: model.active,
            cellphone: model.cellphone,
            address: model.address,
            ubigee: model.ubigee,
            typeVia: model.typeVia,
            nameVia: model.nameVia,
            number: model.number
        });
        this.getCity(model.ubigee);

    }

    getCity(ubigeo: Ubigee) {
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

    get name() {
        return this.modelForm.get('name');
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
        this.sucursalService.findAllPage(params.join('&')).subscribe(data => {
                this.sucursales = data['content'];
                this.totalRecords = data['totalElements'];
            }, (error: any) => {
                this.sucursales = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage)
            });
    }

    open() {
        this.sucursal = {};
        this.builderForm();
        this.dialog = true;
    }

    edit(sucursal: Sucursal) {
        this.sucursal = {...sucursal};
        this.builderForm();
        this.modelToForm(sucursal);
        this.dialog = true;
    }

    hideDialog() {
        this.dialog = false;
        this.submitted = false;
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
        const officeId = this.sucursal.id;
        this.sucursalService.save(this.sucursal).subscribe({
            next: (sucursal) => {
                if (officeId) {
                    this.sucursales[findIndexById(sucursal.id, this.sucursales)] = sucursal;
                    this.showMsg('success', 'Registro actualizado');
                } else {
                    this.sucursales.push(sucursal);
                    this.showMsg('success', 'Registro creado');
                }
            },
            error: (error: any) => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        });

        this.sucursales = [...this.sucursales];
        this.dialog = false;
        this.sucursal = {};
    }

    delete(sucursal: Sucursal) {
        this.confirmationService.confirm({
            message: `¿Está seguro de eliminar la sucursal <strong>${sucursal.name}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            key: 'deleteSucursal',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.sucursal = {};
                this.sucursalService.delete(sucursal.id).subscribe(() => {
                    this.sucursales = this.sucursales.filter(val => val.id !== sucursal.id);
                    this.showMsg('success', 'Registro eliminado');
                }, (error: any) => {
                    const errorMessage =
                        error.error.message !== undefined
                            ? error.error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage);

                });
            }
        });
    }

    exportExcel() {
        const LoadDataRequest: LoadDataRequest<Sucursal, SucursalExcel> = {
            service: this.sucursalService,
            generalExcel: new SucursalExcel(Sucursal.initialize()),
            filterParams: [],
            rowsPerPage: 500,
            filename: 'Sucursal',
            headerHeight: 21,
            rowHeight: 18,
            tableColor: '4444a3',
            headerColor: 'FFFFFF',
            horizontalRowAlign: 'center',
            verticalRowAlign: 'middle'
        }
        this.excelExportService.exportExcel(LoadDataRequest);
    }

    showMsg(type: 'info'|'warn'|'error'|'success', msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Sucursal', detail: msg });
    }

    isValidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
    }
}
