import { Component, OnInit, ViewChild } from '@angular/core';
import { ConfirmationService, MenuItem, MessageService, PrimeNGConfig, SelectItem } from "primeng/api";
import { Customer } from "../../model/customer";
import { FormArray, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Sale } from "../../model/sale";
import { VoucherType } from "../../model/voucher-type";
import { SaleDetail } from "../../model/sale-detail";
import { Sucursal } from "../../model/sucursal";
import { Product } from "../../model/product";
import { SaleStation } from "../../model/sale-station";
import { Table, TableLazyLoadEvent } from "primeng/table";
import { TranslateService } from "@ngx-translate/core";
import { VoucherTypeService } from "../../service/voucher-type.service";
import { CustomerService } from "../../service/customer.service";
import { ProductService } from "../../service/product.service";
import { SaleStationService } from "../../service/sale-station.service";
import { DatePipe } from "@angular/common";
import { ReportService } from "../../service/report.service";
import { Router } from "@angular/router";
import { CashRegisterService } from "../../service/cash-register.service";
import { HttpErrorResponse } from "@angular/common/http";
import { MessageValidators } from "../../validator/message-validators";
import { Constants } from "../../utilities/constants";
import { subtractDaysFromDate } from "../../utilities/dateUtil";
import { FeePayment } from 'src/app/model/FeePayment';
import { AccountReceivableService } from 'src/app/service/account-receivable.service';
import { PaymentStatus } from 'src/app/enum/payment-status';
import { PurchaseService } from 'src/app/service/purchase.service';
import { Purchase } from 'src/app/model/purchase';
import { PurchaseDetail } from 'src/app/model/purchase-detail';
import { SupplierService } from 'src/app/service/supplier.service';
import { AccountPayableService } from 'src/app/service/account-payable.service';
import { ConfigService } from 'src/app/service/config.service';

@Component({
    selector: 'app-accounts-payable',
    templateUrl: './accounts-payable.component.html',
    styleUrls: ['./accounts-payable.component.scss']
})
export class AccountsPayableComponent implements OnInit {

    totalRecords: number;
    totalDetailRecords: number;
    perPage = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    lazyLoadEventDetail: TableLazyLoadEvent;
    cols: any[];
    dialog: boolean;
    suppliers: Customer[] = [];
    supplier: Customer;
    modelForm: FormGroup;
    purchase: Purchase;
    purchases: Purchase[] = [];
    vouchersType: VoucherType[] = [];
    paymentsStatus: SelectItem[] = [];
    totalPrice: number;
    purchaseDetails: PurchaseDetail[] = [];
    sucursal: Sucursal;
    products: Product[];
    saleStation: SaleStation;
    items: MenuItem[];
    formSearch: FormGroup;
    cancelPurchaseDialog: boolean = false;
    purchaseToCancel: Purchase;
    observation: string = '';
    isObservationValid: boolean = true;
    chargeFeePaymentDialog: boolean = false;
    activeDatePaymentPayable: boolean;
    datePaymentPayable: Date;
    purchasePayment: Purchase;
    feePayment: FeePayment;
    @ViewChild('dt1') pTable: Table;
    constructor(private readonly translateService: TranslateService, private readonly config: PrimeNGConfig,
        private readonly fb: FormBuilder, private readonly voucherTypeService: VoucherTypeService, private readonly messageService: MessageService,
        private readonly confirmationService: ConfirmationService, private readonly purchaseService: PurchaseService,
        private readonly supplierService: SupplierService, private readonly productService: ProductService,
        private readonly saleStationService: SaleStationService, private readonly datepipe: DatePipe,
        private readonly reportService: ReportService,
        private readonly accountPayableService: AccountPayableService,
        private router: Router, private readonly cashRegisterService: CashRegisterService,
        private readonly configService: ConfigService,
        ) { }

    ngOnInit(): void {
        this.translate('es');
        this.loadSuppliers();
        this.buildColums();
        this.sucursal = JSON.parse(localStorage.getItem('sucursal'));
        this.saleStation = JSON.parse(localStorage.getItem('saleStation'));
        this.changeSaleStation();
        this.getItemTitle();
        this.buildFormSearch();
        this.loadPaymentStatus();
    }

    buildColums() {
        this.cols = [
            { field: 'actions', header: '#', width: '3rem', minWidth: '3rem' },
            { field: 'purchaseDate', header: 'Fecha', width: '7rem', minWidth: '7rem' },
            { field: 'supplier', header: 'Proveedor', width: '10rem', minWidth: '10rem' },
            { field: 'voucherType', header: 'Tipo comprobante', width: '11rem', minWidth: '11rem' },
            { field: 'voucherNumber', header: 'Comprobante', width: '10rem', minWidth: '10rem' },
            { field: 'total', header: 'Total', width: '7rem', minWidth: '7rem' },
            { field: 'paymentStatus', header: 'Estado de pago', width: '8rem', minWidth: '8rem' },
            { field: 'observation', header: 'Observación', width: '12rem', minWidth: '12rem' },
            { field: 'actions', header: '', width: '70px', minWidth: '5rem' }
        ];
    }
    getItemTitle() {
        this.items = [
            { label: 'Cuentas por pagar', icon: 'pi pi-fw pi-wallet' },
        ];
    }

    loadPaymentStatus() {
        this.paymentsStatus = [
            { label: 'PENDIENTE', value: 'PENDIENTE' },
            { label: 'PAGADO', value: 'PAGADO' },
        ];
    }

    loadSuppliers() {
        this.supplierService.findAll().subscribe(data => {
            this.suppliers = data;
        })
    }

    buildFormSearch() {
        this.formSearch = this.fb.group({
            dateFrom: [null, []],
            supplier: [null, []],
            paymentStatus: [null, []]
        })
    }

    formToModel(): void {
        this.purchase.purchaseDate = this.modelForm.value.purchaseDate;
        this.purchase.supplier = this.modelForm.value.supplier;
        this.purchase.voucherType = this.modelForm.value.voucherType;
        this.purchase.voucherNumber = this.modelForm.value.voucherNumber;
        this.purchase.sucursal = this.sucursal;
        this.purchase.purchaseDetails = [];
        this.modelFormDetails.getRawValue().forEach((detail: any) => this.purchase.purchaseDetails.push(detail.saleDetail));
        this.purchase.saleStation = this.saleStation;

    }

    modelToForm(model: Purchase): void {
        this.modelForm.patchValue({
            saleDate: new Date(model.purchaseDate),
            supplier: model.supplier,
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

    get supplierSearch() {
        return this.formSearch.get('supplier');
    }

    get paymentStatusSearch() {
        return this.formSearch.get('paymentStatus');
    }



    get filterParams(): string[] {
        const params = [];
        if (this.dateSearch.value != undefined && this.dateSearch.value.length > 0) {
            let dateFrom = this.datepipe.transform(this.dateSearch.value[0], 'dd-MM-yyyy');
            params.push(`date_from=${dateFrom}`);
            let dateTo = this.dateSearch.value[1] != null
                ? this.datepipe.transform(this.dateSearch.value[1], 'dd-MM-yyyy')
                : null;
            if (dateTo) {
                params.push(`date_to=${dateTo}`);
            }
        }

        if (this.supplierSearch.value) {
            params.push(`customer_id=${this.supplierSearch.value.id}`);
        }
        if (this.paymentStatusSearch.value) {
            params.push(`voucher_type_id=${this.paymentStatusSearch.value.id}`);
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
        params.push(`type_purchase_sale=${'CREDITO'}`);
        if (event.sortField) {
            params.push(`sortField=${event.sortField}`);
            params.push(`sortOrder=${event.sortOrder}`);
        } else {
            params.push(`sortOrder=${-1}`);
            params.push(`sortField=createdAt`);
        }

        if (this.sucursal !== undefined) {
            params.push(`sucursal_id=${this.sucursal.id}`);
        }

        params = params.concat(this.filterParams);

        this.accountPayableService.findAllPage(params.join('&')).subscribe({
            next: data => {
                this.purchases = data['content'];
                this.totalRecords = data['totalElements'];
            },
            error: error => {
                this.purchases = [];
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

    edit(purchase: Purchase) {
        this.purchase = { ...purchase };
        this.supplier = purchase.supplier;
        this.modelToForm(purchase);
        this.purchaseDetails = purchase.purchaseDetails;
        this.dialog = true;
    }

    hideDialog() {
        this.cancelPurchaseDialog = false;
        this.chargeFeePaymentDialog = false;
    }

    hideChargeFeeDialog() {
        this.chargeFeePaymentDialog = false;
        this.activeDatePaymentPayable = false;
        this.datePaymentPayable = null;
    }
    
    changeSaleStation() {
        this.saleStationService.change.subscribe(data => {
            this.saleStation = data;
        });
    }

    refreshTable() {
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    exportExcel() {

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
    cancelSale() {
        if (!this.observation) {
            this.isValidObs();
            return;
        }
        this.cancelPurchaseDialog = true;
        this.purchaseService.cancel(this.purchaseToCancel.id, this.observation).subscribe({
            next: (resp) => {
                this.cancelPurchaseDialog = false;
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

    loadDetails(purchase: Purchase) {
        this.purchase = purchase;
        if (this.lazyLoadEventDetail) {
            this.loadLazyDetail(this.lazyLoadEventDetail)
        }

    }

    filterSupplierByName(event: any) {
        const query = event.query;
        this.supplierService.findByName(query).subscribe({
            next: suppliers => {
                this.suppliers = suppliers;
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
        if (this.supplier !== undefined) {
            params.push(`supplier_id=${this.supplier.id}`);
        }

        this.purchaseService.findAllPageDetail(params.join('&')).subscribe({
            next: data => {
                this.purchaseDetails = data.content;
                this.totalDetailRecords = data.totalElements;
            },
            error: error => {
                this.purchaseDetails = [];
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

    showDialogPay(purchase: Purchase, feePayment: FeePayment) {
        this.chargeFeePaymentDialog = true;
        this.purchasePayment = purchase;
        this.feePayment = feePayment;
    }

    changeActiveDatePaymentPayable(activeDatePaymentPayable: boolean) {
        if (!activeDatePaymentPayable) {
            this.datePaymentPayable = null;
        }
    }

    payFee() {
        this.feePayment.paymentStatus = PaymentStatus.PAGADO;
        let datePaymentPayable = this.datepipe.transform(this.datePaymentPayable, 'dd-MM-yyyy');
        this.accountPayableService.payById(this.feePayment.id, this.sucursal.id, this.saleStation.id, datePaymentPayable).subscribe({
            next: (feePayment) => {
                this.purchases.forEach((purchaseE) => {
                    if (this.purchasePayment.id = purchaseE.id) {
                        purchaseE.paymentDetail.feePayments = purchaseE.paymentDetail.feePayments.map(feePaymentE => {
                            if (feePaymentE.id == feePayment.id) {
                                return feePayment;
                            }
                            return feePaymentE
                        });
                        const feePaymentDebt = purchaseE.paymentDetail.feePayments.find((feePayment) => feePayment.paymentStatus == PaymentStatus.PENDIENTE);
                        purchaseE.paymentStatus = feePaymentDebt ? PaymentStatus.PENDIENTE : PaymentStatus.PAGADO;
                        return purchaseE;
                    }
                    return purchaseE;
                });
                this.hideChargeFeeDialog();
                this.showMsg('info', "El Pago de la cuota se procesó correctamente");
            },
            error: (error) => {
                this.showMsg('error', "Ocurrió un problema al procesar el pago de la cuota");
            }
        });
    }

    restoreFeePayment(purchase: Purchase, feePayment: FeePayment) {
        this.confirmationService.confirm({
            message: `¿Está seguro que desea restaurar la <strong>${feePayment.name}</strong> a su estado anterior?`,
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            key: 'chargeFeePayment',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            accept: () => {
                feePayment.paymentStatus = PaymentStatus.PENDIENTE;
                this.accountPayableService.cancelFeePayment(feePayment).subscribe({
                    next: (feePayment) => {
                        this.purchases.forEach((purchaseE) => {
                            if (purchase.id = purchaseE.id) {
                                purchaseE.paymentDetail.feePayments = purchaseE.paymentDetail.feePayments.map(feePaymentE => {
                                    if (feePaymentE.id == feePayment.id) {
                                        return feePayment;
                                    }
                                    return feePaymentE
                                });
                                const feePaymentDebt = purchaseE.paymentDetail.feePayments.find((feePayment) => feePayment.paymentStatus == PaymentStatus.PENDIENTE);
                                purchaseE.paymentStatus = feePaymentDebt ? PaymentStatus.PENDIENTE : PaymentStatus.PAGADO;
                                return purchaseE;
                            }
                            return purchaseE;
                        });
                    }
                })
            },
        });
    }

    print(sale: Sale) {
        this.reportService.exportVoucherPdf(sale.id).subscribe({
            next: (dataPdf) => {

            },
            error: (error: HttpErrorResponse) => {

            }
        })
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
