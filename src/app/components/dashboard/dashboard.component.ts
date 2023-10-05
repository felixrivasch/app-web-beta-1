import { Component, OnInit, OnDestroy } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ProductService } from '../../service/product.service';
import { Subscription, tap } from 'rxjs';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { DashboardService } from 'src/app/service/dashboard.service';
import { LocalStorageService } from 'src/app/service/local-storage.service';
import { Sucursal } from 'src/app/model/sucursal';
import { DashboardResponse } from 'src/app/model/dashboard-response';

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

    constructor(private productService: ProductService, public layoutService: LayoutService,
                private readonly dashboardService: DashboardService,
                private readonly localStorageService: LocalStorageService) {
        this.subscription = this.layoutService.configUpdate$.subscribe(() => {
            this.initChart();
        });
    }

    ngOnInit() {
        this.initChart();

        this.items = [
            { label: 'Add New', icon: 'pi pi-fw pi-plus' },
            { label: 'Remove', icon: 'pi pi-fw pi-minus' }
        ];

        this.getSummary();
        this.getBestSale();
    }

    initChart() {
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
        const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

        this.chartData = {
            labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
            datasets: [
                {
                    label: 'Compras',
                    data: [65, 59, 80, 81, 56, 55, 40],
                    fill: false,
                    backgroundColor: documentStyle.getPropertyValue('--bluegray-700'),
                    borderColor: documentStyle.getPropertyValue('--bluegray-700'),
                    tension: .4
                },
                {
                    label: 'Ventas',
                    data: [28, 48, 40, 19, 86, 27, 90],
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
        console.log(sucursal);
        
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

    }

    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }
}
