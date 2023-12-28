import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService, PrimeNGConfig} from "primeng/api";
import {SaleStation} from "../../model/sale-station";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Sucursal} from "../../model/sucursal";
import {Table, TableLazyLoadEvent} from "primeng/table";
import {LocalStorageService} from "../../service/local-storage.service";
import {SucursalService} from "../../service/sucursal.service";
import {CustomValidators} from "../../validator/sync/custom-validators";
import {MessageValidators} from "../../validator/message-validators";
import {Inventory} from "../../model/inventory";
import {InventoryService} from "../../service/inventory.service";
import {InventoryRecord} from "../../model/inventory-record";
import { InventoryMovementConcept, InventoryMovementType } from 'src/app/enum/inventory.enum';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { Product } from 'src/app/model/product';
import { ProductService } from 'src/app/service/product.service';
import {Constants} from "../../utilities/constants";
import {ConfigService} from "../../service/config.service";
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { InventoryExcel } from 'src/app/model/inventory-excel';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss']
})
export class InventoryComponent implements OnInit {

    totalRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    inventories: Inventory[] = [];
    inventory: Inventory;
    modelForm: FormGroup;
    sucursal: Sucursal;
    inventoryRecords: InventoryRecord[];
    totalInventoryRecords: number;
    lazyLoadEventRecords: TableLazyLoadEvent;
    items: MenuItem[];
    formSearch: FormGroup;
    formSearchDetail: FormGroup;
    movements = Object.keys(InventoryMovementType).map(key => ({ value: key, label: InventoryMovementType[key] }));
    concepts = Object.keys(InventoryMovementConcept).map(key => ({ value: key, label: InventoryMovementConcept[key] }));
    products: Product[];
    @ViewChild('dt1') pTable: Table;
    @ViewChild('dt2') pTableDetail: Table;
    constructor(private readonly messageService: MessageService, private readonly confirmationService: ConfirmationService, private readonly localStorageService: LocalStorageService,
                private readonly translateService: TranslateService, private readonly config: PrimeNGConfig, private readonly datepipe: DatePipe, private readonly productService: ProductService,
                public fb: FormBuilder, private readonly inventoryService: InventoryService, private readonly configService: ConfigService,
                readonly excelExportService: ExcelExportService<Inventory, InventoryExcel>,
                ) {

    }

    ngOnInit(): void {
        this.sucursal = JSON.parse(localStorage.getItem('sucursal'));
        this.changeSucursal();
        this.buildColsTable();
        this.getItemTitle();
        this.buildFormSearch();
        this.buildFormDetailSearch();
        this.translate('es');
        this.loadProducts();
    }
    translate(lang: string) {
        this.translateService.use(lang);
        this.translateService.get('calendar').subscribe(res => this.config.setTranslation(res));
    }
    getItemTitle(){
        this.items = [
            {label: 'Inventario de Productos', icon: 'pi pi-fw pi-book'},
        ];
    }
    changeSucursal(){
        this.configService.change.subscribe(data => {
            this.sucursal = data;
            this.search();
        });
    }
    buildColsTable() {
        this.cols = [
            { field: 'actions', header: '', width: '3rem', minWidth: '2rem' },
            { field: 'createdAt', header: 'Fecha registro', width: '12rem', minWidth: '10rem' },
            { field: 'product', header: 'Producto', width: '25rem', minWidth: '15rem' },
            { field: 'stock', header: 'Stock actual', width: '11rem', minWidth: '10rem' },
            { field: 'stock', header: 'Stock anterior', width: '11rem', minWidth: '10rem' },
            { field: 'sucursal', header: 'Sucursal', width: '15rem', minWidth: '10rem' }
        ];
    }
    builderForm() {
        this.modelForm = this.fb.group({
            name: ['', [ Validators.required, CustomValidators.whiteSpaces, Validators.maxLength(150) ]],
            active: [ true, [Validators.required]]
        });
    }
    get datePrincipalSearch() {
        return this.formSearch.get('date');
    }
    get productSearch() {
        return this.formSearch.get('product');
    }
    loadProducts() {
        this.productService.findAll('').subscribe({
            next: (products) => {
                this.products = products;
            }
        })
    }
    get filterParams(): string[] {
        const params = [];
        if (this.datePrincipalSearch.value != undefined && this.datePrincipalSearch.value.length > 0) {
            let dateFrom = this.datepipe.transform(this.datePrincipalSearch.value[0], 'dd-MM-yyyy');
            params.push(`date_from=${dateFrom}`);
            let dateTo = this.datePrincipalSearch.value[1] != null
                ? this.datepipe.transform(this.datePrincipalSearch.value[1], 'dd-MM-yyyy')
                : null;
            if (dateTo){
                params.push(`date_to=${dateTo}`);
            }
        }
        if (this.productSearch.value){
            params.push(`id_product=${this.productSearch.value.id}`);
        }
        return params;
    }

    loadLazy(event: TableLazyLoadEvent) {
        let params = [];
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
        if (this.sucursal !== undefined) {
            params.push(`sucursal_id=${this.sucursal.id}`);
        }

        params = params.concat(this.filterParams);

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
                this.showMsg('error', errorMessage);
            });
    }


    buildFormSearch() {
        this.formSearch = this.fb.group({
            date: [null, [Validators.required]],
            sucursal: [null, []],
            product: [null, []]
        });
    }
    buildFormDetailSearch() {
        this.formSearchDetail = this.fb.group({
            date: [null, []],
            concept: [null, []],
            movement: [null, []]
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

    loadInventoryRecord(inventory: Inventory, expanded: boolean){
        if (!expanded) {
            this.inventory = inventory;
            if (this.lazyLoadEventRecords) {
                this.loadLazyDetail(this.lazyLoadEventRecords)
            }
        }
    }

    loadLazyDetail(event: TableLazyLoadEvent) {
        let params = [];
        this.lazyLoadEventRecords = event;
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

        params = params.concat(this.filterDetailParams);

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
                this.showMsg('error', errorMessage);
            });

    }

    get dateSearch() {
        return this.formSearchDetail.get('date');
    }
    get concept() {
        return this.formSearchDetail.get('concept');
    }
    get movement() {
        return this.formSearchDetail.get('movement');
    }
    get filterDetailParams(): string[] {
        const params = [];
        if (this.dateSearch.value != undefined && this.dateSearch.value.length > 0) {
            let dateFrom = this.datepipe.transform(this.dateSearch.value[0], 'dd-MM-yyyy');
            params.push(`date_from=${dateFrom}`);
            let dateTo = this.dateSearch.value[1] != null
                ? this.datepipe.transform(this.dateSearch.value[1], 'dd-MM-yyyy')
                : null;
            if (dateTo){
                params.push(`date_to=${dateTo}`);
            }
        }
        if (this.concept.value){
            params.push(`inventory_movement_concept=${this.concept.value.value}`);
        }
        if (this.movement.value){
            params.push(`inventory_movement_type=${this.movement.value.value}`);
        }
        return params;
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
    refreshTableDetail() {
        if (this.lazyLoadEventRecords) {
            this.loadLazyDetail(this.lazyLoadEventRecords);
        }
    }
    exportExcelDetail() {

    }
    search() {
        this.pTable.reset();
    }
    searchDetail() {
        this.pTableDetail.reset();

    }
    clearFilter() {
        this.formSearch.reset();
    }
    clearFilterDetail() {
        this.formSearchDetail.reset();
    }
    exportExcel() {
        const loadDataRequest: LoadDataRequest<Inventory, InventoryExcel> = {
            service: this.inventoryService,
            generalExcel: new InventoryExcel(),
            filterParams: this.filterParams,
            rowsPerPage: 500,
            filename: 'Inventory',
            headerHeight: 21,
            rowHeight: 18,
            tableColor: '4444a3',
            headerColor: 'FFFFFF',
            horizontalRowAlign: 'center',
            verticalRowAlign: 'middle'
        }
        this.excelExportService.exportExcel(loadDataRequest);
    }
    showMsg(type: string, msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Inventario', detail: msg });
    }


    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.formSearchDetail, field);
    }

    isValidField(field: string | number) {
        return  MessageValidators.show(this.formSearchDetail, field);
    }

}
