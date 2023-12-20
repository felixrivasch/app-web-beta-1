import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ConfirmationService, LazyLoadEvent, MenuItem, MessageService, PrimeNGConfig } from 'primeng/api';
import {Table, TableLazyLoadEvent} from 'primeng/table';
import { Customer } from 'src/app/model/customer';
import { Product } from 'src/app/model/product';
import { Sale } from 'src/app/model/sale';
import { SaleDetail } from 'src/app/model/sale-detail';
import { SaleStation } from 'src/app/model/sale-station';
import { Sucursal } from 'src/app/model/sucursal';
import { VoucherType } from 'src/app/model/voucher-type';
import { CashRegisterService } from 'src/app/service/cash-register.service';
import { CustomerService } from 'src/app/service/customer.service';
import { ProductService } from 'src/app/service/product.service';
import { ReportService } from 'src/app/service/report.service';
import { SaleStationService } from 'src/app/service/sale-station.service';
import { SaleService } from 'src/app/service/sale.service';
import { VoucherTypeService } from 'src/app/service/voucher-type.service';
import { MessageValidators } from 'src/app/validator/message-validators';
import {Constants} from "../../../../utilities/constants";
import {subtractDaysFromDate} from "../../../../utilities/dateUtil";
import { ConfigService } from 'src/app/service/config.service';
import { ExcelExportService, LoadDataRequest } from 'src/app/service/excel-export.service';
import { CustomerExcel } from 'src/app/model/customer-excel';
import { SaleExcel } from 'src/app/model/sale-excel';

@Component({
    selector: 'app-register-sale',
    templateUrl: './register-sale.component.html',
    styleUrls: ['./register-sale.component.scss']
})
export class RegisterSaleComponent implements OnInit {

    totalRecords: number;
    totalDetailRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    lazyLoadEventDetail: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    customers: Customer[] = [];
    customer: Customer;
    modelForm: FormGroup;
    sale: Sale;
    sales: Sale[] = [];
    vouchersType: VoucherType[] = [];
    totalPrice: number;
    saleDetails: SaleDetail[] = [];
    sucursal: Sucursal;
    products: Product[];
    saleStation: SaleStation;
    items: MenuItem[];
    formSearch: FormGroup;
    cancelSaleDialog: boolean = false;
    saleToCancel: Sale;
    observation: string = '';
    isObservationValid: boolean = true;
    @ViewChild('dt1') pTable: Table;
    constructor(private readonly translateService: TranslateService, private readonly config: PrimeNGConfig,
        private readonly fb: FormBuilder, private readonly voucherTypeService: VoucherTypeService, private readonly messageService: MessageService,
        private readonly confirmationService: ConfirmationService, private readonly saleService: SaleService,
        private readonly customerService: CustomerService, private readonly productService: ProductService,
        private readonly saleStationService: SaleStationService, private readonly datepipe: DatePipe,
        private readonly reportService: ReportService,
        private router: Router, private readonly cashRegisterService: CashRegisterService,
        private readonly configService: ConfigService,
        readonly excelExportService: ExcelExportService<Sale, SaleExcel>,
        ) { }

    ngOnInit(): void {
        this.translate('es');
        this.loadVoucherTypes();
        this.loadCustomer();
        this.buildColums();
        this.sucursal = JSON.parse(localStorage.getItem('sucursal'));
        this.saleStation = JSON.parse(localStorage.getItem('saleStation'));
        this.changeSaleStation();
        this.getItemTitle();
        this.buildFormSearch();
    }

    buildColums() {
        this.cols = [
            { field: 'actions', header: '#', width: '20px', minWidth: '4rem' },
            { field: 'createdAt', header: 'Fecha de registro', width: '100px', minWidth: '11.7rem' },
            { field: 'saleStation', header: 'Estación venta', width: '200px', minWidth: '10.5rem' },
            { field: 'customer', header: 'Cliente', width: '200px', minWidth: '15rem' },
            { field: 'typePurchaseSale', header: 'Tipo venta', width: '180px', minWidth: '9rem' },
            { field: 'voucherType', header: 'Tipo comprobante', width: '180px', minWidth: '12.5rem' },
            { field: 'voucherNumber', header: 'Comprobante', width: '150px', minWidth: '10.5rem' },
            { field: 'total', header: 'Total', width: '170px', minWidth: '7rem' },
            { field: 'canceled', header: 'Estado', width: '85px', minWidth: '9rem' },
            // { field: 'observation', header: 'Observación', width: '200px', minWidth: '20rem' },
            { field: 'actions', header: '', width: '70px', minWidth: '5rem' }
        ];
    }
    getItemTitle() {
        this.items = [
            { label: 'Ventas', icon: 'pi pi-fw pi-chart-line' },
        ];
    }

    loadVoucherTypes() {
        this.voucherTypeService.findAll().subscribe(data => {
            this.vouchersType = data;
        });
    }

    loadCustomer() {
        this.customerService.findAll().subscribe(data => {
            this.customers = data;
        })
    }

    buildFormSearch() {
        this.formSearch = this.fb.group({
            dateFrom: [[subtractDaysFromDate(new Date(), 7), new Date()], []],
            customer: [null, []],
            voucherType: [null, []],
            voucherNumber: [null, []]
        })
    }

    formToModel(): void {
        this.sale.saleDate = this.modelForm.value.saleDate;
        this.sale.customer = this.modelForm.value.customer;
        this.sale.voucherType = this.modelForm.value.voucherType;
        this.sale.voucherNumber = this.modelForm.value.voucherNumber;
        this.sale.sucursal = this.sucursal;
        this.sale.saleDetails = [];
        this.modelFormDetails.getRawValue().forEach((detail: any) => this.sale.saleDetails.push(detail.saleDetail));
        this.sale.saleStation = this.saleStation;

    }

    modelToForm(model: Sale): void {
        this.modelForm.patchValue({
            saleDate: new Date(model.saleDate),
            customer: model.customer,
            voucherType: model.voucherType,
            voucherNumber: model.voucherNumber
        });

    }


    get product() {
        return this.modelForm.get('product');
    }

    get saleDate() {
        return this.modelForm.get('saleDate');
    }

    get voucherType() {
        return this.modelForm.get('voucherType');
    }

    get voucherNumber() {
        return this.modelForm.get('voucherNumber');
    }

    get modelFormDetails(): FormArray {
        return this.modelForm.get('saleDetails') as FormArray;
    }


    get dateSearch() {
        return this.formSearch.get('dateFrom');
    }

    get customerSearch() {
        return this.formSearch.get('customer');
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
            if (dateTo) {
                params.push(`date_to=${dateTo}`);
            }
        }
        if (this.sucursal !== undefined) {
            params.push(`sucursal_id=${this.sucursal.id}`);
        }
        if (this.customerSearch.value) {
            params.push(`customer_id=${this.customerSearch.value.id}`);
        }
        if (this.voucherTypeSearch.value) {
            params.push(`voucher_type_id=${this.voucherTypeSearch.value.id}`);
        }
        if (this.voucherNumberSearch.value) {
            params.push(`voucher_number=${this.voucherNumberSearch.value}`);
        }
        return params;
    }

    totalAmount(saleDetails: SaleDetail[]): number {
        let total = 0.0;
        saleDetails.forEach(it => {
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

        params = params.concat(this.filterParams);

        this.saleService.findAllPage(params.join('&')).subscribe({
            next: data => {
                this.sales = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error: error => {
                this.sales = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage)
            }
        });
    }




    formDetailToFormPurchase(customer: Customer): void {
        this.modelForm.patchValue({
            customer: customer,
        });

        this.saleDetails.forEach(detail => {
            this.addDetail(detail);
        });

    }

    addDetail(detail?: any) {
        const itemsFa = this.modelForm.get('saleDetails') as FormArray;
        itemsFa.push(this.createItemFormDetail(detail));
    }

    createItemFormDetail(detail?: any): FormGroup {
        return this.fb.group({
            saleDetail: [detail, [Validators.required]]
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

        this.cashRegisterService.findActive(params.join('&')).subscribe({
            next: data => {
                this.router.navigateByUrl("/main/sale/register-item")
            },
            error: error => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        });
    }

    selectSaleStationMessage() {

    }

    edit(sale: Sale) {
        this.sale = { ...sale };
        this.customer = sale.customer;
        this.modelToForm(sale);
        this.saleDetails = sale.saleDetails;
        this.dialog = true;
    }

    hideDialog() {
        this.cancelSaleDialog = false;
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

    exportExcel() {
        const loadDataRequest: LoadDataRequest<Sale, SaleExcel> = {
            service: this.saleService,
            generalExcel: new SaleExcel(),
            filterParams: this.filterParams,
            rowsPerPage: 500,
            filename: 'Sale',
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

    selectSaleToCancel(sale: Sale) {
        this.observation = null;
        this.saleToCancel = sale;
        this.cancelSaleDialog = true;
        this.isObservationValid = true;
    }
    isValidObs() {
        this.isObservationValid = !!this.observation
    }
    cancelSale() {
        if (!this.observation) {
            this.isValidObs();
            return;
        }
        this.cancelSaleDialog = true;
        this.saleService.cancel(this.saleToCancel.id, this.observation).subscribe({
            next: (resp) => {
                this.cancelSaleDialog = false;
                this.refreshTable();
            },
            error: (error: any) => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        })
    }

    clearFilter() {
        this.buildFormSearch();
    }

    loadDetails(sale: Sale) {
        this.sale = sale;
        if (this.lazyLoadEventDetail) {
            this.loadLazyDetail(this.lazyLoadEventDetail)
        }

    }

    filterCustomerByName(event: any) {
        const query = event.query;
        this.customerService.findByName(query).subscribe({
            next: customers => {
                this.customers = customers;
            }
        })
    }

    loadLazyDetail(event: TableLazyLoadEvent) {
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
        if (this.sale !== undefined) {
            params.push(`sale_id=${this.sale.id}`);
        }

        this.saleService.findAllPageDetail(params.join('&')).subscribe({
            next: data => {
                this.saleDetails = data.content;
                this.totalDetailRecords = data.totalElements;
            },
            error: error => {
                this.saleDetails = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        });
    }

    getPriceIgv(saleDetail: SaleDetail): number {
        let priceIgv: number = 0;
        if (saleDetail?.igv) {
            priceIgv = saleDetail.price / 1.18;
        } else {
            priceIgv = saleDetail.price;
        }
        return priceIgv;
    }
    getTotal(saleDetail: SaleDetail): number {
        return (saleDetail.quantity * saleDetail.price) - (saleDetail.discount || 0);
    }

    translate(lang: string) {
        this.translateService.use(lang);
        this.translateService.get('calendar').subscribe(res => this.config.setTranslation(res));

    }

    print(sale: Sale) {
        let link = document.createElement('a');
        link.href = sale.urlVoucher;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        link.remove();
    }

    showMsg(type: 'error' | 'info' | 'warn', msg: string) {
        this.messageService.add({ key: 'tst', severity: type, summary: 'Venta', detail: msg });
    }

    isValidField(field: string | number) {
        return MessageValidators.show(this.formSearch, field);
    }

    getFieldMessageError(field: string | number): string | null {
        return MessageValidators.message(this.formSearch, field);
    }

}
