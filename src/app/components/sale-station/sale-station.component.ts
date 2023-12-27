import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Sucursal} from "../../model/sucursal";
import {Table, TableLazyLoadEvent} from "primeng/table";
import {SucursalService} from "../../service/sucursal.service";
import {CustomValidators} from "../../validator/sync/custom-validators";
import {MessageValidators} from "../../validator/message-validators";
import {SaleStationService} from "../../service/sale-station.service";
import {SaleStation} from "../../model/sale-station";
import {LocalStorageService} from 'src/app/service/local-storage.service';
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { SaleStationExcel } from 'src/app/model/sale-station-excel';
import {Constants} from "../../utilities/constants";
import {findIndexById} from "../../utilities/function";
import { ConfigService } from 'src/app/service/config.service';

@Component({
  selector: 'app-sale-station',
  templateUrl: './sale-station.component.html',
  styleUrls: ['./sale-station.component.scss']
})
export class SaleStationComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    saleStations: SaleStation[] = [];
    saleStation: SaleStation;
    modelForm: FormGroup;
    filterGlobal: string;
    sucursal: Sucursal;
    items: MenuItem[];
    @ViewChild('dt1') pTable: Table;

    constructor(private readonly messageService: MessageService, private readonly confirmationService: ConfirmationService, private readonly localStorageService: LocalStorageService,
                readonly excelExportService: ExcelExportService<SaleStation, SaleStationExcel>,
                public fb: FormBuilder, private readonly sucursalService: SucursalService,private readonly saleStationService: SaleStationService,
                public readonly configService: ConfigService,
                ) {

    }

    ngOnInit(): void {
        this.sucursal = JSON.parse(localStorage.getItem('sucursal'));
        this.changeSucursal();
        this.changeSaleStation();
        this.buildColsTable();
        this.getItemTitle();
    }

    getItemTitle(){
        this.items = [
            {label: 'Estaciones de Venta', icon: 'pi pi-fw pi-desktop'},
        ];
    }

    changeSucursal(){
        this.configService.change.subscribe(data => {
            this.sucursal = data;
            this.search();
        });
    }

    changeSaleStation(){
        this.configService.changeSaleStation.subscribe(data => {
            this.saleStation = data;
        });
    }

    buildColsTable() {
        this.cols = [
            { field: 'actions', header: '#', width: '20px', minWidth: '5rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '20rem', minWidth: '10rem' },
            { field: 'name', header: 'Nombre', width: '7rem', minWidth: '15rem' },
            { field: 'active', header: 'Estado', width: '11rem', minWidth: '15rem' },
            { field: 'sucursal', header: 'Sucursal', width: '28rem', minWidth: '13rem' },
            { field: 'actions', header: '', width: '10rem', minWidth: '9rem' }
        ];
    }

    builderForm() {
        this.modelForm = this.fb.group({
            name: ['', [ Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150) ]],
            active: [ true, [Validators.required]]
        });
    }

    formToModel(): void {
        this.saleStation.name = this.modelForm.value.name;
        this.saleStation.active = this.modelForm.value.active;
        this.saleStation.sucursal = this.sucursal;
    }

    modelToForm(model: SaleStation): void {
        this.modelForm.patchValue({
            name: model.name,
            active: model.active,
        });
    }


    loadLazy(event: TableLazyLoadEvent) {
        const params = [];
        let fullParams: string[] = [];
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
        fullParams = params.concat(this.filterParams);

        this.saleStationService.findAllPage(fullParams.join('&')).subscribe(data => {
                this.saleStations = data['content'];
                this.totalRecords = data['totalElements'];
                // this.localStorageService.set('saleStations', this.saleStations);
            },
            error => {
                this.saleStations = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage)
            });
    }

    get filterParams(): string[] {
        const params = [];
        if (this.sucursal !== undefined) {
            params.push(`sucursal_id=${this.sucursal.id}`);
        }

        return params;
    }

    open() {
        this.saleStation = {};
        this.builderForm();
        this.dialog = true;
    }

    edit(saleStation: SaleStation) {
        this.saleStation = { ...saleStation };
        this.builderForm();
        this.modelToForm(saleStation);
        this.dialog = true;
    }

    hideDialog() {
        this.dialog = false;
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

    save() {
        if(this.isInvalidForm) return;
        if(this.isPristineForm) return;
        if (this.modelForm.valid) {
            this.formToModel();
            const saleStationId = this.saleStation.id;
            this.saleStationService.save(this.saleStation).subscribe( {
                next:(data: SaleStation) => {
                    if (saleStationId) {
                        this.saleStations[findIndexById(data.id, this.saleStations)] = data;
                        this.showMsg('success', 'Registro actualizado');
                    } else {
                        this.saleStations.unshift(data);
                        this.showMsg('success', 'Registro creado');
                    }
                    this.dialog = false;
                }, error: (error: any) => {
                    const errorMessage =
                        error.error.message !== undefined
                            ? error.error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage);
                }
            });
            this.saleStations = [...this.saleStations];
            this.saleStation = {};
        }
    }

    delete(model: SaleStation) {
        this.confirmationService.confirm({
            message: `¿Está seguro de eliminar la estación de venta <strong>${model.name}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-trash',
            key: 'delete',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                this.saleStations = this.saleStations.filter(val => val.id !== model.id);
                this.saleStation = {};
                this.saleStationService.delete(model.id).subscribe(() => {
                    this.showMsg('success', 'Se eliminó correctamente');
                }, error => {
                    const errorMessage =
                        error.message !== undefined
                            ? error.message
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

    exportExcel() {
        const loadDataRequest: LoadDataRequest<SaleStation, SaleStationExcel> = {
            service: this.saleStationService,
            generalExcel: new SaleStationExcel(SaleStation.initialize()),
            filterParams: this.filterParams,
            rowsPerPage: 500,
            filename: 'Sale_station',
            headerHeight: 21,
            rowHeight: 18,
            tableColor: '4444a3',
            headerColor: 'FFFFFF',
            horizontalRowAlign: 'center',
            verticalRowAlign: 'middle'
        }
        this.excelExportService.exportExcel(loadDataRequest);
    }

    search() {
        this.pTable.reset();
    }

    clearFilter() {
        this.filterGlobal = undefined;
    }

    showMsg(type: string, msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Estación de Venta', detail: msg });
    }


    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
    }

    isValidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }
}
