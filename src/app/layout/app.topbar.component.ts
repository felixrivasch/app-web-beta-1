import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import { MenuItem } from 'primeng/api';
import { LayoutService } from "./service/app.layout.service";
import {Sucursal} from "../model/sucursal";
import {SucursalService} from "../service/sucursal.service";
import {Constants} from "../components/utilities/shared/constants";
import {LocalStorageService} from "../service/local-storage.service";
import {Router} from "@angular/router";
import { SaleStation } from '../model/sale-station';
import { SaleStationService } from '../service/sale-station.service';
import { ExcelExportService } from '../service/excel-export.service';

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html'
})
export class AppTopBarComponent implements OnInit {

    items!: MenuItem[];

    sucursals: Sucursal[] = [];
    sucursal: Sucursal;
    nameCompany: string;

    saleStations: SaleStation[] = [];
    saleStation: SaleStation;
    hasSaleStation: boolean= true;
    constructor(public layoutService: LayoutService, private readonly sucursalService: SucursalService,
                public readonly saleStationService: SaleStationService, readonly excelExportService: ExcelExportService,
                private readonly localStorageService: LocalStorageService, private router: Router) {
                    

    }

    ngOnInit(): void {
        this.nameCompany = JSON.parse(localStorage.getItem('user')).user.nameCompany.toUpperCase();
        this.loadSucursals();
        this.sucursal = this.localStorageService.get('sucursal');
        this.loadSaleStations();
        this.saleStation = this.localStorageService.get('saleStation');
    }


    loadSucursals(){
        this.sucursalService.findAllByUser().subscribe(data => {
            this.sucursals = data;
        }, (error: any) => {
            this.sucursals = [];
            const errorMessage =
                error.error.message !== undefined
                    ? error.error.message
                    : Constants.ERROR_MESSAGE;
            console.log(errorMessage);
        });
    }

    loadSaleStations() {
        this.saleStationService.findByIdSucursal(this.sucursal.id).subscribe({
            next: saleStations => {               
                this.saleStations = saleStations;
            },
            error: (error: any) => {
                this.saleStations = [];
                const errorMessage =
                    error.error.message !== undefined
                        ? error.error.message
                        : Constants.ERROR_MESSAGE;
                console.log(errorMessage);
            }
        })
    }

    changeSucursal(){
        this.localStorageService.set('sucursal', this.sucursal);
        this.sucursalService.setSucursal(this.sucursal);
        this.loadSaleStations();
    }

    changeSaleStation() {
        this.localStorageService.set('saleStation', this.saleStation);
        this.saleStationService.setSaleStation(this.saleStation);
    }

    exit(){
        // this.localStorageService.clearStorage();
        this.localStorageService.removeItem('sucursal');
        this.localStorageService.removeItem('saleStation');
        this.localStorageService.removeItem('user');
        this.localStorageService.removeItem('saleDetails');
        this.localStorageService.removeItem('purchaseDetails');
        this.router.navigate(['/auth']);
    }
}
