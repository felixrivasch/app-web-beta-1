import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, MessageService, PrimeNGConfig, SelectItem} from "primeng/api";
import {Customer} from "../../model/customer";
import {FormArray, FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Sale} from "../../model/sale";
import {VoucherType} from "../../model/voucher-type";
import {SaleDetail} from "../../model/sale-detail";
import {Sucursal} from "../../model/sucursal";
import {Product} from "../../model/product";
import {SaleStation} from "../../model/sale-station";
import {Table, TableLazyLoadEvent} from "primeng/table";
import {TranslateService} from "@ngx-translate/core";
import {VoucherTypeService} from "../../service/voucher-type.service";
import {SaleService} from "../../service/sale.service";
import {CustomerService} from "../../service/customer.service";
import {ProductService} from "../../service/product.service";
import {SaleStationService} from "../../service/sale-station.service";
import {DatePipe} from "@angular/common";
import {ReportService} from "../../service/report.service";
import {Router} from "@angular/router";
import {CashRegisterService} from "../../service/cash-register.service";
import {HttpErrorResponse} from "@angular/common/http";
import {MessageValidators} from "../../validator/message-validators";
import {Constants} from "../../utilities/constants";
import {subtractDaysFromDate} from "../../utilities/dateUtil";
import { FeePayment } from 'src/app/model/FeePayment';
import { AccountReceivableService } from 'src/app/service/account-receivable.service';
import { PaymentStatus } from 'src/app/enum/payment-status';

@Component({
  selector: 'app-accounts-receivable',
  templateUrl: './accounts-receivable.component.html',
  styleUrls: ['./accounts-receivable.component.scss']
})
export class AccountsReceivableComponent implements OnInit {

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
    paymentsStatus: SelectItem[] = [];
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
    chargeFeePaymentDialog: boolean = false;
    activeDatePaymentReceived: boolean;
    datePaymentReceived: Date;
    salePayment: Sale;
    feePayment: FeePayment;
    @ViewChild('dt1') pTable: Table;
    constructor(private readonly translateService: TranslateService, private readonly config: PrimeNGConfig,
                private readonly fb: FormBuilder, private readonly voucherTypeService: VoucherTypeService, private readonly messageService: MessageService,
                private readonly confirmationService: ConfirmationService, private readonly saleService: SaleService,
                private readonly customerService: CustomerService, private readonly productService: ProductService,
                private readonly saleStationService: SaleStationService, private readonly datepipe: DatePipe,
                private readonly reportService: ReportService,
                private readonly accountReceivableService: AccountReceivableService,
                private router: Router, private readonly cashRegisterService: CashRegisterService) { }

    ngOnInit(): void {
        this.translate('es');
        this.loadCustomer();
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
            { field: 'saleDate', header: 'Fecha', width: '100px', minWidth: '7rem' },
            { field: 'customer', header: 'Cliente', width: '12rem', minWidth: '12rem' },
            { field: 'voucherType', header: 'Tipo comprobante', width: '180px', minWidth: '12rem' },
            { field: 'voucherNumber', header: 'Comprobante', width: '150px', minWidth: '10rem' },
            { field: 'total', header: 'Total', width: '7rem', minWidth: '7rem' },
            { field: 'paymentStatus', header: 'Estado de pago', width: '85px', minWidth: '12rem' },
            { field: 'observation', header: 'Observación', width: '12rem', minWidth: '12rem' },
            { field: 'actions', header: '', width: '70px', minWidth: '5rem' }
        ];
    }
    getItemTitle() {
        this.items = [
            { label: 'Cuentas por cobrar', icon: 'pi pi-fw pi-credit-card' },
        ];
    }

    loadPaymentStatus() {
        this.paymentsStatus = [
            { label: 'PENDIENTE', value: 'PENDIENTE' },
            { label: 'PAGADO', value: 'PAGADO' },
        ];
    }

    loadCustomer() {
        this.customerService.findAll().subscribe(data => {
            this.customers = data;
        })
    }

    buildFormSearch() {
        this.formSearch = this.fb.group({
            dateFrom: [null, []],
            customer: [null, []],
            paymentStatus: [null, []]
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

        if (this.customerSearch.value) {
            params.push(`customer_id=${this.customerSearch.value.id}`);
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
        } else{
            params.push(`sortOrder=${-1}`);
            params.push(`sortField=createdAt`);
        }

        if (this.sucursal !== undefined) {
            params.push(`sucursal_id=${this.sucursal.id}`);
        }

        params = params.concat(this.filterParams);

        this.accountReceivableService.findAllPage(params.join('&')).subscribe({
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

    hideChargeFeeDialog() {
        this.chargeFeePaymentDialog = false;
        this.activeDatePaymentReceived = false;
        this.datePaymentReceived = null;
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

    showDialogCharge(sale: Sale, feePayment: FeePayment) {
        this.chargeFeePaymentDialog = true;
        this.salePayment = sale;
        this.feePayment = feePayment;
    }

    changeActiveDatePaymentReceived(activeDatePaymentReceived: boolean) {
        if (!activeDatePaymentReceived) {
            this.datePaymentReceived = null;
        }
    }

    chargeFee() {
        this.feePayment.paymentStatus = PaymentStatus.PAGADO;
        let datePaymentReceived = this.datepipe.transform(this.datePaymentReceived, 'dd-MM-yyyy');
        this.accountReceivableService.chargeById(this.feePayment.id, this.sucursal.id, this.saleStation.id, datePaymentReceived).subscribe({
            next: (feePayment) => {
                this.sales.forEach((saleE) => {
                    if (this.salePayment.id == saleE.id) {
                        saleE.paymentDetail.feePayments = saleE.paymentDetail.feePayments.map(feePaymentE => {
                            if(feePaymentE.id == feePayment.id) {
                                return feePayment;
                            }
                            return feePaymentE;
                        });
                        const feePaymentDebt = saleE.paymentDetail.feePayments.find((feePayment) => feePayment.paymentStatus == PaymentStatus.PENDIENTE);
                        saleE.paymentStatus = feePaymentDebt ? PaymentStatus.PENDIENTE : PaymentStatus.PAGADO;
                        return saleE;
                    }
                    return saleE;
                });
                this.hideChargeFeeDialog();
                this.showMsg('info', "El Cobro de la cuota se procesó correctamente");
            },
            error: (error) => {
                this.showMsg('error', "Ocurrió un problema al procesar el cobro de la cuota");
            }
        })

    }

    restoreFeePayment (sale: Sale, feePayment: FeePayment) {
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
                this.accountReceivableService.cancelFeePayment(feePayment).subscribe({
                    next: (feePayment) => {
                        this.sales.forEach((saleE) => {
                            if (sale.id = saleE.id) {
                                saleE.paymentDetail.feePayments = saleE.paymentDetail.feePayments.map(feePaymentE => {
                                    if(feePaymentE.id == feePayment.id) {
                                        return feePayment;
                                    }
                                    return feePaymentE
                                });
                                const feePaymentDebt = saleE.paymentDetail.feePayments.find((feePayment) => feePayment.paymentStatus == PaymentStatus.PENDIENTE);
                                saleE.paymentStatus = feePaymentDebt ? PaymentStatus.PENDIENTE : PaymentStatus.PAGADO;
                                return saleE;
                            }
                            return saleE;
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
