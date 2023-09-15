import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { LazyLoadEvent, MessageService } from 'primeng/api';
import { SaleStation } from 'src/app/model/sale-station';
import { Sucursal } from 'src/app/model/sucursal';
import { CashRegisterService } from 'src/app/service/cash-register.service';
import { LocalStorageService } from 'src/app/service/local-storage.service';
import { CashStatement, FormaPagoMovimientoCaja, TipoMovimientoCaja } from '../../enum/cash-register';
import { CashRegister } from 'src/app/model/cash-register';
import { CashRegisterDetail } from 'src/app/model/cash-register-detail';
import { SaleStationService } from 'src/app/service/sale-station.service';
import { Constants } from '../utilities/shared/constants';
import { CashRegisterDetailService } from 'src/app/service/cash-register-detail.service';
import { TotalMovements } from 'src/app/model/total-movements';
import { tap } from 'rxjs';

@Component({
    selector: 'app-cash-register',
    templateUrl: './cash-register.component.html',
    styleUrls: ['./cash-register.component.scss']
})
export class CashRegisterComponent implements OnInit {

    saleStation: SaleStation;
    sucursal: Sucursal;
    startDate: Date = new Date('09/06/2023');
    cols: any[];
    cashRegisters: CashRegister[] = [];
    cashRegister: CashRegister;
    perPage: number = 10;
    lazyLoadEvent: LazyLoadEvent;
    totalRecords: number = 0;
    dataUser: any;
    dialog: boolean= false;

    selectedIncome: CashRegisterDetail;
    paymentMethodsIncome: any[] = [];
    paymentMethodsExpense: any[] = [];
        // {concept: 'EFECTIVO', amount: 0},
        // {concept: 'PLIN', amount: 0},
        // { concept: 'TRANSFERENCIA BANCARIA', amount: 0},
        // {concept: 'TARJETA', amount: 0},
        // {concept: 'YAPE', amount: 0}
    //];
    totalMovements: TotalMovements;
    incomesExpenses: CashRegisterDetail[] = [];
    cashRegisterDetails: CashRegisterDetail[] = [];
    perPageDetail: number = 10;
    lazyLoadEventDetail: LazyLoadEvent;
    totalRecordsDetail: number = 0;
    methodPaymentSelected: string;
    movementConceptSelected: string;

    constructor(private readonly localStorageService: LocalStorageService, private readonly saleStationService: SaleStationService,
        private readonly cashRegisterService: CashRegisterService, private readonly cashRegisterDetailService: CashRegisterDetailService,
        private readonly datePipe: DatePipe, private readonly messageService: MessageService) { }

    ngOnInit(): void {
        this.saleStation = this.localStorageService.get('saleStation');
        this.sucursal = this.localStorageService.get('sucursal');
        this.dataUser = this.localStorageService.get('user');
        this.buildColsTable();
        this.setSaleStation();
        this.changeSaleStation();
    }

    buildColsTable() {
        this.cols = [
            { field: 'actions', header: '', width: '5rem', minWidth: '4rem' },
            { field: 'starDate', header: 'Fecha registro', width: '10rem', minWidth: '10rem' },
            { field: 'name', header: 'Turno', width: '10rem', minWidth: '6rem' },
            { field: 'ruc', header: 'Saldo inicial', width: '12rem', minWidth: '9rem' },
            { field: 'ubigee', header: 'Ingreso total', width: '9rem', minWidth: '9rem' },
            { field: 'address', header: 'Egresos total', width: '13rem', minWidth: '9rem' },
            { field: 'serviceEndDate', header: 'Saldo', width: '14rem', minWidth: '7rem' },
            { field: 'cashStatement', header: 'Estado', width: '6rem', minWidth: '9em' },
            { field: 'endDate', header: 'Fecha cierre', width: '10rem', minWidth: '10rem' },
            { field: 'actions', header: '', width: '12rem', minWidth: '7rem' }
        ];
    }

    get colsDetail() {
        return [
            { field: 'actions', header: '', width: '6rem', minWidth: '5rem' },
            { field: 'createdAt', header: 'Fecha', width: '10rem', minWidth: '10rem' },
            { field: 'description', header: 'Descripción', width: '12rem', minWidth: '10rem' },
            { field: 'stateMovement', header: 'Estado', width: '10rem', minWidth: '9rem' },
            { field: 'amount', header: 'Monto', width: '10rem', minWidth: '9rem' },
            { field: 'actions', header: 'Acciones', width: '10rem', minWidth: '7rem' }
        ];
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
            starDate: this.startDate
        }

        this.cashRegisterService.regiter(bodyCashRegister).subscribe({
            next: (resp: any) => {
                console.log('resp: ', resp);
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


    search() {
        if (this.lazyLoadEvent) {
            this.lazyLoadEvent.first = 0;
            this.loadLazy(this.lazyLoadEvent);
        }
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
        const fullParams = params.concat(this.filterParams);

        this.cashRegisterService.findAllPage(fullParams.join('&')).subscribe({
            next: (data) => {
                this.cashRegisters = data.content;
                this.totalRecords = data.totalElements;
            }
        })
    }

    loadLazyDetail(event: LazyLoadEvent) {
        console.log('event: ', event);
        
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
                this.cashRegisterDetails = data.content;
                this.totalRecordsDetail = data.totalElements;
            }
        })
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
        filterParams.push(`id_cash_register=${this.dataUser.user.idCompany}`);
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

    show(cashRegister: any) {

    }
    print(cashRegister: any) {

    }
    closed(cashRegister: any) {

    }
    delete(cashRegister: any) {

    }

    showSales() {
        console.log('show sales');

    }

    changeSaleStation(){
        this.saleStationService.change.subscribe(data => {
            this.saleStation = data;
        });
    }
    
    findTotal(idCashRegister: number, expanded: boolean) {
        const param = [];
        if (!expanded) {
            param.push(`id_cash_register=${idCashRegister}`);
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
            this.cashRegisterDetailService.findAll(idCashRegister).subscribe({
                next: incomesExpenses => {
                    const groupedDataIncome = {
                        EFECTIVO : 0,
                        TARJETA : 0,
                        YAPE : 0,
                        PLIN : 0,
                        TRANSFERENCIA : 0,
                        CREDITO : 0,
                    };
                    const groupedDataExpenses = {
                        EFECTIVO : 0,
                        TARJETA : 0,
                        YAPE : 0,
                        PLIN : 0,
                        TRANSFERENCIA : 0,
                        CREDITO : 0,
                    };

                    this.incomesExpenses = incomesExpenses;

                    incomesExpenses
                    .filter(incomeExpense => incomeExpense.movementType == TipoMovimientoCaja.INGRESO)
                    .forEach(incomeExpense => {
                        const methodPayment = incomeExpense.purchase.paymentDetail?.methodPayment;
                            const amount = incomeExpense.amount;

                            if (!groupedDataIncome[methodPayment]) {
                                groupedDataIncome[methodPayment] = 0;
                            }
                            groupedDataIncome[methodPayment] += amount;

                    });
                    this.paymentMethodsIncome = [...Object.keys(groupedDataIncome)
                        .map((key, value) => {
                            return {concept: key, amount: groupedDataIncome[key]}
                        })];
                    
                    incomesExpenses
                    .filter(incomeExpense => incomeExpense.movementType == TipoMovimientoCaja.EGRESO)
                    .forEach(incomeExpense => {
                        const methodPayment = incomeExpense.purchase.paymentDetail?.methodPayment;
                            const amount = incomeExpense.amount;

                            if (!groupedDataExpenses[methodPayment]) {
                                groupedDataExpenses[methodPayment] = 0;
                            }
                            groupedDataExpenses[methodPayment] += amount;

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

    showMsg(type: 'error' | 'info' | 'warn', msg: string) {
        this.messageService.add({ key: 'tstBox', severity: type, summary: 'Caja', detail: msg });
    }
}
