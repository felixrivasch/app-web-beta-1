import {Component, OnInit, ViewChild} from '@angular/core';
import {FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService, PrimeNGConfig} from 'primeng/api';
import {Product} from 'src/app/model/product';
import {Purchase} from 'src/app/model/purchase';
import {PurchaseDetail} from 'src/app/model/purchase-detail';
import {Sucursal} from 'src/app/model/sucursal';
import {Supplier} from 'src/app/model/supplier';
import {VoucherType} from 'src/app/model/voucher-type';
import {TranslateService} from "@ngx-translate/core";
import {VoucherTypeService} from 'src/app/service/voucher-type.service';
import {PurchaseService} from 'src/app/service/purchase.service';
import {SupplierService} from 'src/app/service/supplier.service';
import {ProductService} from 'src/app/service/product.service';
import {SaleStationService} from 'src/app/service/sale-station.service';
import {SaleStation} from 'src/app/model/sale-station';
import {Table, TableLazyLoadEvent} from "primeng/table";
import {DatePipe} from "@angular/common";
import {Router} from "@angular/router";
import {CashRegisterService} from "../../../../service/cash-register.service";
import {MessageValidators} from 'src/app/validator/message-validators';
import {ExcelExportService, LoadDataRequest} from 'src/app/service/excel-export.service';
import {PurchaseExcel} from 'src/app/model/purchase-excel';
import {Constants} from "../../../../utilities/constants";
import {subtractDaysFromDate} from "../../../../utilities/dateUtil";
import { ConfigService } from 'src/app/service/config.service';
import { SpentService } from 'src/app/service/spent.service';
import { Spent } from 'src/app/model/spent';
import { SpentDetail } from 'src/app/model/spent-detail';

@Component({
  selector: 'app-show-spent',
  templateUrl: './show-spent.component.html',
  styleUrls: ['./show-spent.component.scss']
})
export class ShowSpentComponent implements OnInit {

    totalRecords: number;
    totalDetailRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    lazyLoadEventDetail: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    suppliers: Supplier[] = [];
    supplier: Supplier;
    modelForm: FormGroup;
    purchase: Purchase;
    spents: Spent[] = [];
    vouchersType: VoucherType[] = [];
    totalPrice: number;
    purchaseDetails: PurchaseDetail [] = [];
    sucursal: Sucursal;
    products: Product[];
    saleStation: SaleStation;
    items: MenuItem[];
    formSearch: FormGroup;
    cancelPurchaseDialog: boolean = false;
    purchaseToCancel: Purchase;
    observation: string = '';
    isObservationValid: boolean = true;
    @ViewChild('dt1') pTable: Table;
    constructor( private readonly translateService: TranslateService, private readonly config: PrimeNGConfig,
                 private readonly fb: FormBuilder, private readonly voucherTypeService: VoucherTypeService, private readonly messageService: MessageService,
                 private readonly confirmationService: ConfirmationService, private readonly spentService: SpentService,
                 private readonly supplierService: SupplierService, private readonly productService: ProductService,
                 private readonly saleStationService: SaleStationService, private readonly datepipe: DatePipe,
                 readonly excelExportService: ExcelExportService<Purchase, PurchaseExcel>,
                 private router: Router, private readonly cashRegisterService: CashRegisterService,
                 private readonly configService: ConfigService,
                 ) { }

    ngOnInit(): void {
        this.translate('es');
        this.loadVoucherTypes();
        this.buildColums();
        this.sucursal = JSON.parse(localStorage.getItem('sucursal'));
        this.saleStation = JSON.parse(localStorage.getItem('saleStation'));
        this.changeSucursal();
        this.changeSaleStation();
        this.getItemTitle();
        this.buildFormSearch();
    }

    buildColums() {
        this.cols = [
            { field: 'actions', header: '#', width: '3rem', minWidth: '3rem' },
            { field: 'purchaseDate', header: 'Fecha', width: '12rem', minWidth: '12rem' },
            { field: 'saleStation', header: 'Estación venta', width: '12rem', minWidth: '12rem' },
            { field: 'supplier', header: 'Proveedor', width: '200px', minWidth: '15rem' },
            { field: 'typePurchaseSale', header: 'Tipo compra', width: '9.5rem', minWidth: '9.5rem' },
            { field: 'voucherType', header: 'Tipo comprobante', width: '13rem', minWidth: '13rem' },
            { field: 'voucherNumber', header: 'Comprobante', width: '12rem', minWidth: '12rem' },
            { field: 'total', header: 'Total', width: '8rem', minWidth: '8rem' },
            // { field: 'canceled', header: 'Estado', width: '85px', minWidth: '9rem' },
            // { field: 'observation', header: 'Observación', width: '200px', minWidth: '20rem' },
            // { field: 'actions', header: '', width: '70px', minWidth: '5rem' }
        ];
    }
    getItemTitle(){
        this.items = [
            {label: 'Ver Gastos', icon: 'pi pi-fw pi-book'},
        ];
    }

    loadVoucherTypes() {
        this.voucherTypeService.findAll().subscribe(data => {
            this.vouchersType = data;
        });
    }

    filterSuppliersByName(event: any) {
        const query = event.query;
        this.supplierService.findByName(query).subscribe({
            next: suppliers => {
                this.suppliers = suppliers;
            }
        })
    }

    buildFormSearch() {
        this.formSearch = this.fb.group({
            dateFrom: [[subtractDaysFromDate(new Date(), 7),new Date()] , []],
            supplier: [null, []],
            voucherType: [null, []],
            voucherNumber: [null, []]
        })
    }

    formToModel(): void {
        this.purchase.purchaseDate = this.modelForm.value.purchaseDate;
        this.purchase.supplier = this.modelForm.value.supplier;
        this.purchase.voucherType = this.modelForm.value.voucherType;
        this.purchase.voucherNumber = this.modelForm.value.voucherNumber;
        this.purchase.sucursal = this.sucursal;
        this.purchase.purchaseDetails = [];
        this.modelFormDetails.getRawValue().forEach((detail:any) => this.purchase.purchaseDetails.push(detail.purchaseDetail));
        this.purchase.saleStation = this.saleStation;

    }

    modelToForm(model: Purchase): void {
        this.modelForm.patchValue({
            purchaseDate: new Date(model.purchaseDate),
            supplier: model.supplier,
            voucherType: model.voucherType,
            voucherNumber: model.voucherNumber
        });

    }


    get product() {
        return this.modelForm.get('product');
    }
    get purchaseDate() {
        return this.modelForm.get('purchaseDate');
    }
    get voucherType() {
        return this.modelForm.get('voucherType');
    }
    get voucherNumber() {
        return this.modelForm.get('voucherNumber');
    }
    get modelFormDetails(): FormArray {
        return this.modelForm.get('purchaseDetails') as FormArray;
    }

    get dateSearch() {
        return this.formSearch.get('dateFrom');
    }
    get supplierSearch() {
        return this.formSearch.get('supplier');
    }
    get voucherTypeSearch() {
        return this.formSearch.get('voucherType');
    }
    get voucherNumberSearch() {
        return this.formSearch.get('voucherNumber');
    }

    get filterParams(): string[] {
        const params = [];
        if (this.dateSearch.value !== undefined && this.dateSearch.value.length > 0) {
            let dateFrom = this.datepipe.transform(this.dateSearch.value[0], 'dd-MM-yyyy');
            params.push(`date_from=${dateFrom}`);
            let dateTo = this.dateSearch.value[1] != null
                ? this.datepipe.transform(this.dateSearch.value[1], 'dd-MM-yyyy')
                : null;
            if (dateTo){
                params.push(`date_to=${dateTo}`);
            }
        }

        if (this.supplierSearch.value){
            params.push(`supplier_id=${this.supplierSearch.value.id}`);
        }
        if (this.voucherTypeSearch.value){
            params.push(`voucher_type_id=${this.voucherTypeSearch.value.id}`);
        }
        if (this.voucherNumberSearch.value){
            params.push(`voucher_number=${this.voucherNumberSearch.value}`);
        }
        if (this.sucursal) {
            params.push(`sucursal_id=${this.sucursal.id}`);
        }
        return params;
    }

    totalAmount(spentDetails: SpentDetail[]): number {
        if(!spentDetails) return 0;
        let total= 0.0;
        spentDetails.forEach(it => {
            let discount = it.discount ? it.discount : 0;
            total = total + (it.price * it.quantity) - discount;
        })

        return total;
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

        this.spentService.findAllPage(params.join('&')).subscribe(data => {
                this.spents = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error => {
                this.spents = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            });
    }




    formDetailToFormPurchase(supplier: Supplier): void {
        this.modelForm.patchValue({
            supplier: supplier,
        });

        this.purchaseDetails.forEach(detail => {
            this.addDetail(detail);
        });

    }

    addDetail(detail?: any) {
        const itemsFa = this.modelForm.get('purchaseDetails') as FormArray;
        itemsFa.push(this.createItemFormDetail(detail));
    }

    createItemFormDetail(detail?: any): FormGroup {
        return this.fb.group({
            purchaseDetail: [detail, [Validators.required]]
        });
    }


    open() {
        let params = [];
        params.push(`id_sucursal=${this.sucursal.id}`);
        if (!this.saleStation) {
            this.showMsg('warn', 'Seleccione una estación de venta');
            return;
        }
        params.push(`id_sale_station=${this.saleStation.id}`);
        this.cashRegisterService.findActive(params.join('&')).subscribe( (data) => {
            this.router.navigateByUrl("/main/spent/register-spent")

        }, error => {
            const errorMessage =
                error.error.message !== undefined
                    ? error.error.message
                    : Constants.ERROR_MESSAGE;
            this.showMsg('error', errorMessage);
        })
    }

    selectSaleStationMessage() {

    }

    edit(purchase: Purchase) {
        this.purchase = {...purchase};
        this.supplier = purchase.supplier;
        this.modelToForm(purchase);
        this.purchaseDetails = purchase.purchaseDetails;
        this.dialog = true;
    }

    hideDialog() {
        this.cancelPurchaseDialog = false;
    }

    changeSucursal() {
        this.configService.change.subscribe(data => {
            this.sucursal = data;
        });
    }

    changeSaleStation(){
        this.configService.changeSaleStation.subscribe(data => {
            this.saleStation = data;
        });
    }

    refreshTable() {
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    exportExcel(){
        // const LoadDataRequest: LoadDataRequest<Purchase, PurchaseExcel> = {
        //     service: this.purchaseService,
        //     generalExcel: new PurchaseExcel(),
        //     filterParams: this.filterParams,
        //     rowsPerPage: 500,
        //     filename: 'Purchase',
        //     headerHeight: 21,
        //     rowHeight: 18,
        //     tableColor: '4444a3',
        //     headerColor: 'FFFFFF',
        //     horizontalRowAlign: 'center',
        //     verticalRowAlign: 'middle'
        // }
        // this.excelExportService.exportExcel(LoadDataRequest);
    }

    search() {
        this.pTable.reset();
    }

    selectPurchaseToCancel(purchase: Purchase) {
        this.observation = null;
        this.purchaseToCancel = purchase;
        this.cancelPurchaseDialog = true;
        this.isObservationValid = true;
    }
    isValidObs() {
        this.isObservationValid = !!this.observation
    }
    // cancelPurchase(){
    //     if (!this.observation) {
    //         this.isValidObs();
    //         return;
    //     }
    //     this.cancelPurchaseDialog = true;
    //     this.spentService.cancel(this.purchaseToCancel.id, this.observation).subscribe({
    //         next: (resp) => {
    //             this.cancelPurchaseDialog = false;
    //             this.refreshTable();
    //         },
    //         error: (error: any) => {
    //             const errorMessage =
    //                 error.error.message !== undefined
    //                     ? error.error.message
    //                     : Constants.ERROR_MESSAGE;
    //             this.showMsg('error', errorMessage);
    //         }
    //     })
    // }

    clearFilter(){
        this.buildFormSearch();
    }

    // loadDetails(purchase: Purchase){
    //     this.purchase = purchase;
    //     if (this.lazyLoadEventDetail) {
    //         this.loadLazyDetail(this.lazyLoadEventDetail)
    //     }

    // }

    // loadLazyDetail(event: TableLazyLoadEvent){
    //     const params = [];
    //     this.lazyLoadEvent = event;
    //     const pageNumber = event.first / this.perPage;
    //     params.push(`pageNumber=${pageNumber}`);
    //     params.push(`perPage=${this.perPage}`);
    //     if (event.sortOrder) {
    //         params.push(`sortOrder=${event.sortOrder}`);
    //     }
    //     if (event.sortField) {
    //         params.push(`sortField=${event.sortField}`);
    //     }
    //     if (this.purchase !== undefined) {
    //         params.push(`purchase_id=${this.purchase.id}`);
    //     }

    //     this.spentService.findAllPageDetail(params.join('&')).subscribe(data => {
    //             this.purchaseDetails = data['content'];
    //             this.totalDetailRecords = data['totalElements'];
    //         },
    //         error => {
    //             this.purchaseDetails = [];
    //             const errorMessage =
    //                 error.error.message !== undefined
    //                     ? error.error.message
    //                     : Constants.ERROR_MESSAGE;
    //             this.showMsg('error', errorMessage)
    //         });
    // }

    getPriceIgv(purchaseDetail: PurchaseDetail): number {
        let priceIgv: number = 0;
        if (purchaseDetail?.igv) {
            priceIgv = purchaseDetail.price / 1.18;
        }else {
            priceIgv = purchaseDetail.price;
        }
        return priceIgv;
    }
    getTotal(purchaseDetail: PurchaseDetail): number {
        return (purchaseDetail.quantity * purchaseDetail.price) - (purchaseDetail.discount || 0);
    }

    translate(lang: string) {
        this.translateService.use(lang);
        this.translateService.get('calendar').subscribe(res => this.config.setTranslation(res));

    }

    showMsg(type: 'error' | 'info' | 'warn', msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Compra', detail: msg });
    }

    isValidField(field: string | number) {
        return  MessageValidators.show(this.formSearch, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.formSearch, field);
    }
}
