import { Component, OnInit } from '@angular/core';
import {Sucursal} from "../../model/sucursal";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ConfirmationService, LazyLoadEvent, MessageService} from "primeng/api";
import {findIndexById} from "../utilities/shared/function";
import {Constants} from "../utilities/shared/constants";
import {SucursalService} from "../../service/sucursal.service";
import {UbigeeService} from "../../service/ubigee.service";
import {Ubigee} from "../../model/ubigee";

@Component({
  selector: 'app-sucursal',
  templateUrl: './sucursal.component.html',
  styleUrls: ['./sucursal.component.scss']
})
export class SucursalComponent implements OnInit {

    totalRecords: number;
    perPage = 20;
    lazyLoadEvent: LazyLoadEvent;
    cols: any[];
    dialog: boolean;
    submitted: boolean;
    sucursales: Sucursal[] = [];
    sucursal: Sucursal;
    modelForm: FormGroup;
    cities: Ubigee[] = [];
    constructor(private readonly sucursalService: SucursalService, private readonly messageService: MessageService,
                private readonly confirmationService: ConfirmationService, private readonly fb: FormBuilder,
                private readonly ubiggeService: UbigeeService) { }

    ngOnInit(): void {

        this.cols = [
            { field: 'name', header: 'Nombre', width: '200px' },
            { field: 'address', header: 'Direccion', width: '150px' },
            { field: 'cellphone', header: 'Celular', width: '150px' },
            { field: 'phone', header: 'Telefono', width: '100px' },
            { field: 'accion', header: '', width: '100px' }
        ];
    }

    filterCitiesByName(event: any) {
        const query = event.query;
        this.ubiggeService.findCity(query).subscribe(data => {
            this.cities = data;
        });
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
            name: ['', [Validators.required]],
            address: [ '', [Validators.required]],
            ubigee: [null, [Validators.required]],
            phone: [ '' ],
            cellphone: [ '' ],
            active: [true, [Validators.required]]
        });
    }

    formToModel(): void {
        this.sucursal.name = this.modelForm.value.name;
        this.sucursal.address = this.modelForm.value.address;
        this.sucursal.phone = this.modelForm.value.phone;
        this.sucursal.cellphone = this.modelForm.value.cellphone;
        this.sucursal.active = this.modelForm.value.active;
        this.sucursal.ubigee= this.modelForm.value.ubigee;

    }

    modelToForm(model: Sucursal): void {
        this.modelForm.patchValue({
            name: model.name,
            address: model.address,
            phone: model.phone,
            cellphone: model.cellphone,
            active: model.active,
            ubigee: model.ubigee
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
            data => {
                if (data != null) {
                    this.modelForm.patchValue({
                        ubigee: data
                    });
                }

            }
        );

    }

    get name() {
        return this.modelForm.get('name');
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

        this.sucursalService.findAllPage(params.join('&')).subscribe(data => {
                this.sucursales = data['content'];
                this.totalRecords = data['totalElements'];
            }, (error: any) => {
                this.sucursales = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                console.log(errorMessage);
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

    save() {
        if (this.modelForm.valid) {
            this.formToModel();
            const officeId = this.sucursal.id;
            this.sucursalService.save(this.sucursal).subscribe((data: Sucursal) => {
                if (officeId) {
                    this.sucursales[findIndexById(data.id, this.sucursales)] = data;
                    this.showMsg('success', 'Registro actualizado');
                } else {
                    this.sucursales.push(data);
                    this.showMsg('success', 'Registro creado');
                }
            }, (error: any) => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            });

            this.sucursales = [...this.sucursales];
            this.dialog = false;
            this.sucursal = {};
        }

    }

    delete(sucursal: Sucursal) {
        this.confirmationService.confirm({
            message: 'Esta seguro de eliminar la sucursal '.concat(sucursal.name).concat(' ?'),
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            key: 'deleteSucursal',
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

    showMsg(type: string, msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Oficina', detail: msg });
    }

}
