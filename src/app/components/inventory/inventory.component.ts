import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService} from "primeng/api";
import {SaleStation} from "../../model/sale-station";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Sucursal} from "../../model/sucursal";
import {Table} from "primeng/table";
import {LocalStorageService} from "../../service/local-storage.service";
import {SucursalService} from "../../service/sucursal.service";
import {CustomValidators} from "../../validator/sync/custom-validators";
import {Constants} from "../utilities/shared/constants";
import {MessageValidators} from "../../validator/message-validators";
import {Inventory} from "../../model/inventory";
import {InventoryService} from "../../service/inventory.service";
import {InventoryRecord} from "../../model/inventory-record";

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss']
})
export class InventoryComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: LazyLoadEvent;
    cols: any[];
    dialog: boolean;
    inventories: Inventory[] = [];
    inventory: Inventory;
    modelForm: FormGroup;
    filterGlobal: string;
    sucursal: Sucursal;
    inventoryRecords: InventoryRecord[];
    totalInventoryRecords: number;
    lazyLoadEventRecords: LazyLoadEvent;
    items: MenuItem[];

    @ViewChild('dt1') pTable: Table;
    constructor(private readonly messageService: MessageService, private readonly confirmationService: ConfirmationService, private readonly localStorageService: LocalStorageService,
                public fb: FormBuilder, private readonly sucursalService: SucursalService,private readonly inventoryService: InventoryService) {

    }

    ngOnInit(): void {
        this.sucursal = JSON.parse(localStorage.getItem('sucursal'));
        this.changeSucursal();
        this.buildColsTable();
        this.getItemTitle();
    }
    getItemTitle(){
        this.items = [
            {label: 'Inventario de Productos', icon: 'pi pi-fw pi-book'},
        ];
    }
    changeSucursal(){
        this.sucursalService.change.subscribe(data => {
            this.sucursal = data;
            this.search();
        });
    }

    buildColsTable() {
        this.cols = [
            { field: 'actions', header: '', width: '5rem', minWidth: '5rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '20rem', minWidth: '10rem' },
            { field: 'product', header: 'Producto', width: '7rem', minWidth: '15rem' },
            { field: 'stock', header: 'Stock actual', width: '11rem', minWidth: '10rem' },
            { field: 'stock', header: 'Stock anterior', width: '11rem', minWidth: '10rem' },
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
        // this.saleStation.name = this.modelForm.value.name;
        // this.saleStation.active = this.modelForm.value.active;
        // this.saleStation.sucursal = this.sucursal;
    }

    modelToForm(model: SaleStation): void {
        this.modelForm.patchValue({
            name: model.name,
            active: model.active,
        });
    }

    loadInventoryRecord(inventory: Inventory){
        this.inventory = inventory;
        if (this.lazyLoadEventRecords) {
            this.loadLazyDetail(this.lazyLoadEventRecords)
        }

    }
    loadLazyDetail(event: LazyLoadEvent) {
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
        if (this.inventory !== undefined) {
            params.push(`inventory_id=${this.inventory.id}`);
        }

        this.inventoryService.findInventoryRecordPage(params.join('&')).subscribe(data => {
                this.inventoryRecords = data['content'];
                this.totalInventoryRecords = data['totalElements'];
            },
            error => {
                this.inventoryRecords = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                console.log(errorMessage);
            });

    }


    loadLazy(event: LazyLoadEvent) {
        const params = [];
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

        if (this.sucursal !== undefined) {
            params.push(`sucursal_id=${this.sucursal.id}`);
        }


        this.inventoryService.findAllPage(params.join('&')).subscribe(data => {
                this.inventories = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error => {
                this.inventories = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                console.log(errorMessage);
            });
    }

    open() {
        this.inventory = {};
        this.builderForm();
        this.dialog = true;
    }

    edit(inventory: Inventory) {
        this.inventory = { ...inventory };
        this.builderForm();
        this.modelToForm(inventory);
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



    delete(model: Inventory) {
        this.confirmationService.confirm({
            message: 'Esta seguro de eliminar a '.concat(model.product.name.concat(' ?')),
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            key: 'delete',
            accept: () => {
                this.inventories = this.inventories.filter(val => val.id !== model.id);
                this.inventory = {};
                this.inventoryService.delete(model.id).subscribe(() => {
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

    search() {
        this.pTable.reset();
    }

    clearFilter() {
        this.filterGlobal = undefined;
    }

    showMsg(type: string, msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Inventario', detail: msg });
    }


    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.modelForm, field);
    }

    isValidField(field: string | number) {
        return  MessageValidators.show(this.modelForm, field);
    }

}
