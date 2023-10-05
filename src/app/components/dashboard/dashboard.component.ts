import { Component, OnInit, OnDestroy } from '@angular/core';
import { MenuItem, PrimeNGConfig } from 'primeng/api';
import { ProductService } from '../../service/product.service';
import { Subscription, tap } from 'rxjs';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { DashboardService } from 'src/app/service/dashboard.service';
import { LocalStorageService } from 'src/app/service/local-storage.service';
import { Sucursal } from 'src/app/model/sucursal';
import { DashboardResponse } from 'src/app/model/dashboard-response';
import { ReportSalePurchase } from 'src/app/model/purchase-sale';
import { getMonth } from '../utilities/shared/dateUtil';
import { Purchase } from 'src/app/model/purchase';
import { TranslateService } from '@ngx-translate/core';

@Component({
    templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit, OnDestroy {

    items!: MenuItem[];

    chartData: any;

    chartOptions: any;

    stackedData: any;
    stackedOptions: any;

    subscription!: Subscription;

    dashboardSummary: DashboardResponse;
    dashboardBestSellers: DashboardResponse[];
    bestSellerQuantity: number;
    year: Date = new Date();
    reportSalePurchase: ReportSalePurchase;
    bestRecurringCustomers: DashboardResponse[];
    bestRecurringCustomerQuantity: number;
    yearMonth: Date = new Date();
    reportSalePurchaseMonth: ReportSalePurchase;
    
    constructor(private productService: ProductService, public layoutService: LayoutService,
                private readonly dashboardService: DashboardService,
                private readonly localStorageService: LocalStorageService,
                private readonly translateService: TranslateService, private readonly config: PrimeNGConfig) {
    }

    ngOnInit() {
        this.items = [
            { label: 'Add New', icon: 'pi pi-fw pi-plus' },
            { label: 'Remove', icon: 'pi pi-fw pi-minus' }
        ];
        this.translate('es');
        this.getSummary();
        this.getBestSale();
        this.getRecurringCustomers();
        this.getPurchaseSale();
        this.getPurchaseSaleMonth();
    }

    initChart() {
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
        const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

        this.chartData = {
            labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio',
                    'Agosto', 'Septiembre', 'Obtubre', 'Noviembre', 'Diciembre'],
            datasets: [
                {
                    label: 'Compras',
                    data: this.reportSalePurchase.purchases.map(purchase => purchase.amount),
                    fill: false,
                    backgroundColor: documentStyle.getPropertyValue('--bluegray-700'),
                    borderColor: documentStyle.getPropertyValue('--bluegray-700'),
                    tension: .4
                },
                {
                    label: 'Ventas',
                    data: this.reportSalePurchase.sales.map(sale => sale.amount),
                    fill: false,
                    backgroundColor: documentStyle.getPropertyValue('--green-600'),
                    borderColor: documentStyle.getPropertyValue('--green-600'),
                    tension: .4
                }
            ]
        };

        this.chartOptions = {
            plugins: {
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                },
                y: {
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                }
            }
        };
    }

    initBarChat() {
        this.stackedData = {
            labels: this.reportSalePurchaseMonth.purchases.map(purchase => purchase.day),
            datasets: [{
                type: 'bar',
                label: 'Compras',
                backgroundColor: '#42A5F5',
                data: this.reportSalePurchaseMonth.purchases.map(purchase => purchase.amount)
            }, {
                type: 'bar',
                label: 'Ventas',
                backgroundColor: '#66BB6A',
                data: this.reportSalePurchaseMonth.sales.map(sale => sale.amount)
            }]
        };

        this.stackedOptions = {
            plugins: {
                tooltips: {
                    mode: 'index',
                    intersect: false
                },
                legend: {
                    labels: {
                        color: '#495057'
                    }
                }
            },
            scales: {
                x: {
                    stacked: true,
                    ticks: {
                        color: '#495057'
                    },
                    grid: {
                        color: '#ebedef'
                    }
                },
                y: {
                    stacked: true,
                    ticks: {
                        color: '#495057'
                    },
                    grid: {
                        color: '#ebedef'
                    }
                }
            }
        };
    }

    getSummary() {
        const sucursal = this.localStorageService.get('sucursal') as Sucursal;
        this.dashboardService.findSummary(sucursal.id).subscribe({
            next: dashboardSummary => {
                this.dashboardSummary = dashboardSummary;
            }
        })
    }

    getBestSale() {
        const sucursal = this.localStorageService.get('sucursal') as Sucursal;
        this.dashboardService.findBestSale(sucursal.id)
        .pipe(
            tap(bestRecurringCustomers => {
                const quantities = bestRecurringCustomers.map(bestRecurringCustomer => bestRecurringCustomer.quantity);
                this.bestSellerQuantity = Math.max(...quantities);
            })
        )
        .subscribe({
            next: bestSales => {
                this.dashboardBestSellers = bestSales.map(bestSale => {
                    let percent = (bestSale.quantity/this.bestSellerQuantity)*100;
                    bestSale.percent = percent.toFixed(2).concat('%');
                    return bestSale;
                });
            }
        })
    }

    getPurchaseSale() {
        const sucursal = this.localStorageService.get('sucursal') as Sucursal;
        this.dashboardService.findPurchaseSale(sucursal.id, this.year.getFullYear()).subscribe({
            next: reportSalePurchase => {
                this.reportSalePurchase = reportSalePurchase;
                this.initChart();
            }
        })
    }

    getPurchaseSaleMonth() {
        const sucursal = this.localStorageService.get('sucursal') as Sucursal;
        this.dashboardService.findPurchaseSaleMonth(sucursal.id, this.yearMonth.getFullYear(), getMonth(this.yearMonth)).subscribe({
            next: reportSalePurchaseMonth => {
                this.reportSalePurchaseMonth = reportSalePurchaseMonth;
                this.initBarChat();
            }
        })
    }

    getRecurringCustomers() {
        this.dashboardService.findRecurringCustomers()
        .pipe(
            tap(dashboardBestSellers => {
                const quantities = dashboardBestSellers.map(dashboardBestSeller => dashboardBestSeller.quantity);
                this.bestRecurringCustomerQuantity = Math.max(...quantities);
            })
        )
        .subscribe({
            next: dashboardBestSellers => {
                this.bestRecurringCustomers = dashboardBestSellers.map(dashboardBestSeller => {
                    let percent = (dashboardBestSeller.quantity/this.bestRecurringCustomerQuantity)*100;
                    dashboardBestSeller.percent = percent.toFixed(2).concat('%');
                    return dashboardBestSeller;
                });
            }
        })
    }

    translate(lang: string) {
        this.translateService.use(lang);
        this.translateService.get('calendar').subscribe(res => this.config.setTranslation(res));
    }

    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }
}
