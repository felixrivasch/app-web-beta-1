import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { LocalStorageService } from '../service/local-storage.service';
import { Sucursal } from '../model/sucursal';
import { SaleStation } from '../model/sale-station';
import { SaleStationService } from '../service/sale-station.service';
import { SucursalService } from '../service/sucursal.service';
import { Constants } from '../utilities/constants';
import {ConfigService} from "../service/config.service";

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html'
})
export class AppTopbarComponent implements OnInit {

    @ViewChild('menubutton') menuButton!: ElementRef;
    sucursals: Sucursal[] = [];
    sucursal: Sucursal;
    nameCompany: string;

    saleStations: SaleStation[] = [];
    saleStation: SaleStation;
    hasSaleStation: boolean= true;
    constructor(public layoutService: LayoutService,
                private readonly localStorageService: LocalStorageService,
                public readonly saleStationService: SaleStationService,
                private readonly sucursalService: SucursalService, private readonly configService: ConfigService
    ) { }

    ngOnInit(): void {
        this.nameCompany = JSON.parse(localStorage.getItem('user')).user.nameCompany.toUpperCase();
        this.loadSucursals();
        this.sucursal = this.localStorageService.get('sucursal');
        this.loadSaleStations();
        this.saleStation = this.localStorageService.get('saleStation');
    }

    onMenuButtonClick() {
        this.layoutService.onMenuToggle();
    }

    onProfileButtonClick() {
        this.layoutService.showProfileSidebar();
    }
    onConfigButtonClick() {
        this.layoutService.showConfigSidebar();
    }

    changeSaleStation() {
        this.localStorageService.set('saleStation', this.saleStation);
        //this.saleStationService.setSaleStation(this.saleStation);
        this.configService.setSaleStation(this.saleStation);
    }

    changeSucursal(){
        this.localStorageService.set('sucursal', this.sucursal);
        //this.sucursalService.setSucursal(this.sucursal);
        this.configService.setSucursal(this.sucursal);
        this.loadSaleStations();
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

}

