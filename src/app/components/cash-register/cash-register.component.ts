import {DatePipe} from '@angular/common';
import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MenuItem, Message, MessageService, PrimeNGConfig} from 'primeng/api';
import {SaleStation} from 'src/app/model/sale-station';
import {Sucursal} from 'src/app/model/sucursal';
import {CashRegisterService} from 'src/app/service/cash-register.service';
import {LocalStorageService} from 'src/app/service/local-storage.service';
import {CashStatement, TipoMovimientoCaja} from '../../enum/cash-register';
import {CashRegister} from 'src/app/model/cash-register';
import {CashRegisterDetail} from 'src/app/model/cash-register-detail';
import {SaleStationService} from 'src/app/service/sale-station.service';

import {CashRegisterDetailService} from 'src/app/service/cash-register-detail.service';
import {TotalMovements} from 'src/app/model/total-movements';
import {CashRegisterCurrentAmount} from 'src/app/model/CashRegisterCurrentAmount';

import {Table, TableLazyLoadEvent} from "primeng/table";
import { TranslateService } from '@ngx-translate/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {Constants} from "../../utilities/constants";
import {findIndexById} from "../../utilities/function";
import { HttpErrorResponse } from '@angular/common/http';
import * as moment from 'moment-timezone';
import { ConfigService } from 'src/app/service/config.service';
import { OverlayPanel } from 'primeng/overlaypanel';

@Component({
    selector: 'app-cash-register',
    templateUrl: './cash-register.component.html',
    styleUrls: ['./cash-register.component.scss'],
    providers: [MessageService]
})
export class CashRegisterComponent implements OnInit {

    saleStation: SaleStation;
    sucursal: Sucursal;
    startDate: Date | string = new Date();
    initialBalance: number = 0;
    cols: any[];
    cashRegisters: CashRegister[] = [];
    perPage: number = 10;
    lazyLoadEvent: TableLazyLoadEvent;
    totalRecords: number = 0;
    dataUser: any;
    dialog: boolean= false;
    paymentMethodsIncome: {concept: string, amount: number}[] = [];
    paymentMethodsExpense: any[] = [];
    totalMovements: TotalMovements;
    incomesExpenses: CashRegisterDetail[] = [];
    cashRegisterDetails: CashRegisterDetail[] = [];
    perPageDetail: number = 10;
    lazyLoadEventDetail: TableLazyLoadEvent;
    totalRecordsDetail: number = 0;
    methodPaymentSelected: string;
    movementConceptSelected: string;
    items: MenuItem[];
    cashRegisterSelected: CashRegister;
    cashRegisterCurrentAmounts: CashRegisterCurrentAmount[] =[];
    @ViewChild('dt1') pTable: Table;
    messages: Message[];
    cashRegisterOpened: CashRegister;
    showCashRegisterOpened: boolean;
    @ViewChild('opCashRegisterDetail') oPanel: OverlayPanel;
    cashRegisterDetailSelected: CashRegisterDetail;
    starDateFormatted: string | Date;

    constructor(private readonly localStorageService: LocalStorageService, private readonly saleStationService: SaleStationService,
        private readonly cashRegisterService: CashRegisterService, private readonly cashRegisterDetailService: CashRegisterDetailService,
        private readonly confirmationService: ConfirmationService,
        private readonly translateService: TranslateService, private readonly config: PrimeNGConfig,
        private readonly datePipe: DatePipe, private readonly messageService: MessageService,
        private readonly configService: ConfigService,) { }

    ngOnInit(): void {
        this.saleStation = this.localStorageService.get('saleStation');
        this.sucursal = this.localStorageService.get('sucursal');
        this.dataUser = this.localStorageService.get('user');
        this.buildColsTable();
        this.setSaleStation();
        this.changeSaleStation();
        this.getItemTitle();
        this.translate('es');
        this.messages = [ { severity: 'info', summary: 'Info', detail: 'Message Content' } ];
        this.getActiveCashRegister();
    }

    buildColsTable() {
        this.cols = [
            { field: 'actions', header: '', width: '4rem', minWidth: '3rem' },
            { field: 'starDate', header: 'Fecha registro', width: '10rem', minWidth: '10rem' },
            { field: 'workshift', header: 'Turno', width: '10rem', minWidth: '6rem' },
            { field: 'initialBalance', header: 'Saldo inicial', width: '12rem', minWidth: '9rem' },
            { field: 'income', header: 'Ingreso total', width: '11rem', minWidth: '9rem' },
            { field: 'expense', header: 'Egreso total', width: '13rem', minWidth: '9rem' },
            { field: 'cashBalance', header: 'Saldo', width: '14rem', minWidth: '7rem' },
            { field: 'cashStatement', header: 'Estado', width: '6rem', minWidth: '9em' },
            { field: 'closeDate', header: 'Fecha cierre', width: '10rem', minWidth: '10rem' },
            // { field: 'actions', header: '', width: '12rem', minWidth: '7rem' }
        ];
    }

    get colsDetail() {
        return [
            { field: 'actions', header: '#', width: '3rem', minWidth: '2rem' },
            { field: 'createdAt', header: 'Fecha', width: '7rem', minWidth: '7rem' },
            { field: 'description', header: 'Descripción', width: '14rem', minWidth: '14rem' },
            { field: 'stateMovement', header: 'Estado', width: '9rem', minWidth: '7rem' },
            { field: 'amount', header: 'Monto', width: '9rem', minWidth: '9rem' },
            { field: 'actions', header: 'Acciones', width: '3rem', minWidth: '3rem' }
        ];
    }

    getItemTitle(){
        this.items = [
            {label: 'Caja', icon: 'pi pi-desktop'},
        ];
    }

    clearMessages() {
        this.messages = [];
    }

    getActiveCashRegister() {
        if (!this.sucursal) {
            this.showMsg('warn', 'Seleccione una sucursal');
            return;
        }
        if (!this.saleStation) {
            this.showMsg('warn', 'Seleccione una estación de venta');
            return;
        }

        this.cashRegisterService.findBySucursalAndCashRegister(this.sucursal.id, this.saleStation.id, true)
        .subscribe({
            next: (cashRegister: CashRegister) => {
                this.cashRegisterOpened = cashRegister;
                
                if (cashRegister) {
                    const startDate = cashRegister.starDate;
                    const today = moment(new Date()).tz('America/Lima').format('DD-MM-YYYY');
                    this.showCashRegisterOpened = (startDate != today);
                    this.starDateFormatted = moment(new Date(startDate)).tz('America/Lima').format('DD-MM-YYYY');
                }
            },
            error: (error: HttpErrorResponse) => {
                const errorMessage =
                error.error.message !== undefined
                    ? error.error.message
                    : Constants.ERROR_MESSAGE;
                this.messages[0].detail = errorMessage;
                this.showMsg('error', errorMessage);
            }
        })
    }

    goCashRegister() {
        this.startDate = new Date(this.cashRegisterOpened.starDate);
        const today = moment(new Date()).tz('America/Lima').format('YYYY-MM-DD');
        this.showCashRegisterOpened = (this.cashRegisterOpened.starDate != today);
        this.search();
    }

    setSaleStation() {
        const salesStation = this.localStorageService.get('saleStation');
        if (salesStation) {
            this.saleStation = salesStation
        }
    }

    apertura() {
        if (!this.saleStation) {
            this.showMsg('warn', 'Seleccione una estación de venta');
            return;
        }
        const bodyCashRegister = {
            sucursal: this.sucursal,
            saleStation: this.saleStation,
            starDate: this.startDate,
            initialBalance: this.initialBalance
        }

        this.cashRegisterService.register(bodyCashRegister).subscribe({
            next: data => {
                this.cashRegisters.push(data);
                this.showMsg('success', 'Aperturado correctamente');
            },
            error: error => {
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                this.showMsg('error', errorMessage);
            }
        })
    }


    loadLazy(event: TableLazyLoadEvent) {
        if (!this.sucursal) {
            this.showMsg('warn', 'Seleccione una sucursal');
            return;
        }
        if (!this.saleStation) {
            this.showMsg('warn', 'Seleccione una estación de venta');
            return;
        }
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
        const fullParams = params.concat(this.filterParams);

        this.cashRegisterService.findAllPage(fullParams.join('&')).subscribe({
            next: (data) => {
                this.cashRegisters = data.content;
                this.totalRecords = data.totalElements;
            }
        })
    }

    loadLazyDetail(event: TableLazyLoadEvent) {
        const params = [];
        this.lazyLoadEventDetail = event;
        this.perPageDetail = event.rows;
        const pageNumber = event.first / this.perPageDetail;

        params.push(`pageNumber=${pageNumber}`);
        params.push(`perPage=${this.perPageDetail}`);

        if (event.sortOrder) {
            params.push(`sortOrder=${event.sortOrder}`);
        }
        if (event.sortField) {
            params.push(`sortField=${event.sortField}`);
        }
        const fullParams = params.concat(this.filterParamsDetail);

        this.cashRegisterDetailService.findAllPage(fullParams.join('&')).subscribe({
            next: (data) => {
                this.cashRegisterDetails = data.content
                    .filter(cashRegisterDetail => {
                        if (cashRegisterDetail.sale) {
                            return cashRegisterDetail.sale?.typePurchaseSale != 'CREDITO';
                        } else if (cashRegisterDetail.purchase) {
                            return cashRegisterDetail.purchase?.typePurchaseSale != 'CREDITO';
                        } else {
                            return cashRegisterDetail.spent?.typePurchaseSale != 'CREDITO'
                        }
                    });
                this.totalRecordsDetail = data.totalElements;
            }
        })
    }

    search() {
        if (!this.saleStation) {
            this.showMsg('warn', 'Seleccione una estación de venta');
            return;
        }
        this.pTable.reset();
    }

    refreshTable() {
        if (this.lazyLoadEvent) {
            this.loadLazy(this.lazyLoadEvent);
        }
    }

    open() {

    }

    exportExcel() {

    }

    searchDetail(movementConcept: string, methodPayment: string) {
        this.methodPaymentSelected = methodPayment;
        this.movementConceptSelected = movementConcept;
        if (this.lazyLoadEventDetail) {
            this.lazyLoadEventDetail.first = 0;
            this.loadLazyDetail(this.lazyLoadEventDetail);
        }
    }

    get filterParams(): string[] {
        const filterParams = [];
        filterParams.push(`start_date=${this.datePipe.transform(this.startDate, 'dd-MM-yyyy')}`);
        filterParams.push(`id_company=${this.dataUser.user.idCompany}`);
        filterParams.push(`id_sucursal=${this.sucursal.id}`);
        filterParams.push(`id_sale_station=${this.saleStation.id}`);
        return filterParams;
    }

    get filterParamsDetail(): string[] {
        const filterParams = [];
        filterParams.push(`id_cash_register=${this.cashRegisterSelected.id}`);
        // filterParams.push(`movement_concept=${this.sucursal.id}`);

        if (this.movementConceptSelected) {
            filterParams.push(`movement_concept=${this.movementConceptSelected}`);
        }
        if (this.methodPaymentSelected) {
            filterParams.push(`method_payment=${this.methodPaymentSelected}`);
        }
        return filterParams;
    }

    get turno(): number {
        return this.cashRegisters.filter(cr => cr.cashStatement === CashStatement.CERRADA).length + 1;
    }

    print(cashRegister: any) {
        const doc = new jsPDF();

        autoTable(doc, {
            styles:{ halign: 'center'},
            margin: { left: 60, right: 60 },
            head: [
                [
                    {
                        content: `Reporte de Caja (${this.cashRegisterSelected.starDate})`,
                        colSpan: 2,
                        styles: {
                           fillColor:'ffffff', fontStyle: 'bold', textColor: '000000',
                           cellPadding: {bottom: 7}
                        },
                    }
                ],
                [
                    {
                        content: 'Ingresos',
                        colSpan: 2,
                        styles: {
                           fillColor:'4444a3', fontStyle: 'bold', textColor: 'ffffff'
                        }
                    }
                ],
                [
                    {
                        content: ['Concepto'],
                        styles: {
                            fillColor:'D9D9D9', fontStyle: 'bold', textColor: '000000'
                        }
                    },
                    {
                        content: ['Monto'],
                        styles:{
                            fillColor:'D9D9D9', fontStyle: 'bold', textColor: '000000'
                        }
                    }
                ]
            ],
            body: [
                ...this.paymentMethodsIncome.map(
                    paymentMethodsIncome => [paymentMethodsIncome.concept, paymentMethodsIncome.amount]
                )
            ],
        });

        autoTable(doc, {
            styles:{ halign: 'center'},
            margin: { left: 60, right: 60 },
            head: [
                [
                    {
                        content: 'Egresos',
                        colSpan: 2,
                        styles: {
                           fillColor:'4444a3', fontStyle: 'bold', textColor: 'ffffff'
                        }
                    }
                ],
                [
                    {
                        content: ['Concepto'],
                        styles: {
                            fillColor:'D9D9D9', fontStyle: 'bold', textColor: '000000'
                        }
                    },
                    {
                        content: ['Monto'],
                        styles:{
                            fillColor:'D9D9D9', fontStyle: 'bold', textColor: '000000'
                        }
                    }
                ]
            ],
            body: [
                ...this.paymentMethodsExpense.map(
                    paymentMethodsIncome => [paymentMethodsIncome.concept, paymentMethodsIncome.amount]
                )
            ],
        });
        doc.save('table.pdf')

    }

    changeSaleStation(){
        this.configService.changeSaleStation.subscribe(data => {
            this.saleStation = data;
        });
    }

    findTotal(cashRegister: CashRegister, expanded: boolean) {
        const param = [];
        if (!expanded) {
            this.cashRegisterSelected = cashRegister;
            param.push(`id_cash_register=${cashRegister.id}`);
            this.cashRegisterDetailService.findTotals(param).subscribe({
                next: totalMovements => {
                    this.totalMovements = totalMovements;
                },
                error: error => {
                    const errorMessage =
                        error.error.message !== undefined
                            ? error.error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage);
                }
            });
            this.cashRegisterDetailService.findAll(cashRegister.id).subscribe({
                next: incomesExpenses => {
                    const groupedDataIncome = {
                        EFECTIVO : 0,
                        TARJETA : 0,
                        YAPE : 0,
                        PLIN : 0,
                        TRANSFERENCIA : 0,
                        // CREDITO : 0,
                    };
                    const groupedDataExpenses = {
                        EFECTIVO : 0,
                        TARJETA : 0,
                        YAPE : 0,
                        PLIN : 0,
                        TRANSFERENCIA : 0,
                        // CREDITO : 0,
                    };

                    this.incomesExpenses = incomesExpenses;

                    incomesExpenses
                    .filter(incomeExpense => incomeExpense.movementType == TipoMovimientoCaja.INGRESO)
                    .filter(incomeExpense => incomeExpense.purchase?.typePurchaseSale != 'CREDITO')
                    .forEach(incomeExpense => {
                        if (incomeExpense.stateMovement == 'ACTIVO') {
                            const methodPayment = incomeExpense.sale?.paymentDetail?.methodPayment;
                            const amount = incomeExpense.amount;

                            if (!groupedDataIncome[methodPayment]) {
                                groupedDataIncome[methodPayment] = 0;
                            }
                            groupedDataIncome[methodPayment] += amount;
                        }
                    });
                    this.paymentMethodsIncome = [...Object.keys(groupedDataIncome)
                        .map((key, value) => {
                            return {concept: key, amount: groupedDataIncome[key]}
                        })];

                    incomesExpenses
                    .filter(incomeExpense => incomeExpense.movementType == TipoMovimientoCaja.EGRESO)
                    .filter(incomeExpense => incomeExpense.purchase?.typePurchaseSale != 'CREDITO')
                    .forEach(incomeExpense => {
                        if (incomeExpense.stateMovement == 'ACTIVO') {
                            const methodPayment = incomeExpense.purchase?.paymentDetail?.methodPayment ||
                                                incomeExpense.spent?.paymentDetail?.methodPayment;
                            const amount = incomeExpense.amount;

                            if (!groupedDataExpenses[methodPayment]) {
                                groupedDataExpenses[methodPayment] = 0;
                            }
                            groupedDataExpenses[methodPayment] += amount;
                        }
                    });

                    this.paymentMethodsExpense = [...Object.keys(groupedDataExpenses)
                                                    .map((key, value) => {
                                                        return {concept: key, amount: groupedDataExpenses[key]}
                                                    })];
                },
                error: error => {
                    const errorMessage =
                        error?.error.message != undefined
                            ? error.error.message
                            : Constants.ERROR_MESSAGE;
                    this.showMsg('error', errorMessage);
                }
            });
        }
    }

    getTotalIncome(cashRegister: CashRegister): number{
        let totalIncome = 0;
        cashRegister.cashRegisterDetails
            .filter(incomeExpense => incomeExpense.stateMovement != 'ANULADO')
            .filter(incomeExpense => incomeExpense.movementType == TipoMovimientoCaja.INGRESO)
            .forEach(detail => {
                totalIncome += detail.amount;
            })
        return totalIncome;
    }

    getTotalExpense(cashRegister: CashRegister): number{
        let totalExpense = 0;
        cashRegister.cashRegisterDetails
            .filter(incomeExpense => incomeExpense.stateMovement != 'ANULADO')
            .filter(incomeExpense => incomeExpense.movementType == TipoMovimientoCaja.EGRESO)
            .forEach(detail => {
                totalExpense += detail.amount;
            })
        return totalExpense;
    }

    getTotalCash(cashRegister: CashRegister): number {
        // return cashRegister.initialBalance + this.getTotalIncome(cashRegister) - this.getTotalExpense(cashRegister);
        return (cashRegister?.initialBalance || 0) + (this.totalMovements?.totalIncome || 0) - (this.totalMovements?.totalExpenses || 0)
    }

    getVoucherTypePrefix(detail: CashRegisterDetail): string {
        switch (detail.movementConcept) {
            case 'COMPRAS':
                return detail.purchase?.voucherType.prefix;
            case 'OTROS_EGRESOS':
                return detail.spent?.voucherType?.prefix; 
            default:
                return detail.sale?.voucherType.prefix
        }
    }
    closeCashRegister() {

        this.incomesExpenses.forEach( incomeExpense => {
            let cashRegisterCurrentAmounts = {
                amount: incomeExpense.amount,
                cashRegister: this.cashRegisterSelected
            }
            this.cashRegisterCurrentAmounts.push(cashRegisterCurrentAmounts);
        })
         this.cashRegisterService.closed(this.cashRegisterCurrentAmounts, this.cashRegisterSelected.id).subscribe( {
             next: data => {
                 this.cashRegisters[findIndexById(data.id, this.cashRegisters)] = data;
                 this.showMsg('success', 'Cerrada correctamente');
                 this.getActiveCashRegister();

            }, error: error => {
                 const errorMessage =
                     error?.error.message != undefined
                         ? error.error.message
                         : Constants.ERROR_MESSAGE;
                 this.showMsg('error', errorMessage);
             }
         })
    }

    confirmClose() {
        this.confirmationService.confirm({
            message: `¿Esta seguro de cerrar la caja del turno <strong>${this.cashRegisterSelected.workshift}</strong>?`,
            header: 'Confirmar',
            icon: 'pi pi-lock',
            acceptLabel: 'Aceptar',
            acceptButtonStyleClass: 'p-button-success p-button-outlined p-button-rounded',
            rejectLabel: 'Cancelar',
            rejectButtonStyleClass: 'p-button-danger p-button-outlined p-button-rounded',
            key: 'cashClose',
            accept: () => {
                this.closeCashRegister();
                this.cashRegisterSelected.cashStatement = 'CERRADA';
            }
        });
    }

    exportPdf() {
        const doc = new jsPDF()

        // autoTable(doc, { html: '#my-table' })
        autoTable(doc, {
            styles:{ halign: 'center'},
            head: [
                [
                    {
                        content: 'Ingresos',
                        colSpan: 2,
                        styles: {
                           fillColor:'4444a3', fontStyle: 'bold', textColor: 'ffffff'
                        }
                    }
                ],
                [
                    {
                        content: ['Concepto'],
                        styles: {
                            fillColor:'D9D9D9', fontStyle: 'bold', textColor: '000000'
                        }
                    },
                    {
                        content: ['Monto'],
                        styles:{
                            fillColor:'D9D9D9', fontStyle: 'bold', textColor: '000000'
                        }
                    }
                ]
            ],
            body: [
                ...this.paymentMethodsIncome.map(
                    paymentMethodsIncome => [paymentMethodsIncome.concept, paymentMethodsIncome.amount]
                )
            ],
        });

        autoTable(doc, {
            styles:{ halign: 'center'},
            head: [
                [
                    {
                        content: 'Egresos',
                        colSpan: 2,
                        styles: {
                           fillColor:'4444a3', fontStyle: 'bold', textColor: 'ffffff'
                        }
                    }
                ],
                [
                    {
                        content: ['Concepto'],
                        styles: {
                            fillColor:'D9D9D9', fontStyle: 'bold', textColor: '000000'
                        }
                    },
                    {
                        content: ['Monto'],
                        styles:{
                            fillColor:'D9D9D9', fontStyle: 'bold', textColor: '000000'
                        }
                    }
                ]
            ],
            body: [
                ...this.paymentMethodsExpense.map(
                    paymentMethodsIncome => [paymentMethodsIncome.concept, paymentMethodsIncome.amount]
                )
            ],
        });
        doc.save('table.pdf')

    }

    viewDetail(event: any, cashRegisterDetail: CashRegisterDetail) {
        this.cashRegisterDetailSelected = cashRegisterDetail;
        this.oPanel.toggle(event);
    }

    translate(lang: string) {
        this.translateService.use(lang);
        this.translateService.get('calendar').subscribe(res => this.config.setTranslation(res));

    }

    showMsg(type: 'error' | 'info' | 'warn' | 'success', msg: string) {
        this.messageService.add({ key: 'tstBox', severity: type, summary: 'Caja', detail: msg });
    }
}
