import { Component, OnInit, OnDestroy } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ProductService } from '../../service/product.service';
import { Subscription, tap } from 'rxjs';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { DashboardService } from 'src/app/service/dashboard.service';
import { LocalStorageService } from 'src/app/service/local-storage.service';
import { Sucursal } from 'src/app/model/sucursal';
import { DashboardResponse } from 'src/app/model/dashboard-response';
import { ReportSalePurchase } from 'src/app/model/purchase-sale';

@Component({
    templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit, OnDestroy {

    items!: MenuItem[];

    chartData: any;

    chartOptions: any;

    subscription!: Subscription;

    dashboardSummary: DashboardResponse;
    dashboardBestSellers: DashboardResponse[];
    bestSellerQuantity: number;
    year: Date = new Date();
    reportSalePurchase: ReportSalePurchase;
    
    constructor(private productService: ProductService, public layoutService: LayoutService,
                private readonly dashboardService: DashboardService,
                private readonly localStorageService: LocalStorageService) {
        this.subscription = this.layoutService.configUpdate$.subscribe(() => {
            this.initChart();
        });
    }

    ngOnInit() {
        this.items = [
            { label: 'Add New', icon: 'pi pi-fw pi-plus' },
            { label: 'Remove', icon: 'pi pi-fw pi-minus' }
        ];

        this.getSummary();
        this.getBestSale();
        this.getPurchaseSale();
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
            tap(bestSales => {
                const quantities = bestSales.map(bestSale => bestSale.quantity);
                this.bestSellerQuantity = Math.max(...quantities);
            })
        )
        .subscribe({
            next: bestSales => {
                this.dashboardBestSellers = bestSales.map(bestSale => {
                    bestSale.percent = ((bestSale.quantity/this.bestSellerQuantity)*100).toFixed(2).concat('%');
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

    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }
}
