import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { LocalStorageService } from '../service/local-storage.service';
import { Sucursal } from '../model/sucursal';
import { SaleStation } from '../model/sale-station';
import { SaleStationService } from '../service/sale-station.service';
import { SucursalService } from '../service/sucursal.service';
import { Constants } from '../utilities/constants';
import {ConfigService} from "../service/config.service";
import { UserSummary } from '../model/userSummary';
import { LoginResponse } from '../model/login-response';

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html',
})
export class AppTopbarComponent implements OnInit {

    @ViewChild('menubutton') menuButton!: ElementRef;
    sucursals: Sucursal[] = [];
    sucursal: Sucursal;

    saleStations: SaleStation[] = [];
    saleStation: SaleStation;
    hasSaleStation: boolean= true;
    user: UserSummary;

    constructor(public layoutService: LayoutService,
                private readonly localStorageService: LocalStorageService,
                public readonly saleStationService: SaleStationService,
                private readonly sucursalService: SucursalService, private readonly configService: ConfigService
    ) { 
        this.getUser();
    }

    ngOnInit(): void {
        this.loadSucursals();
        this.sucursal = this.localStorageService.get('sucursal');
        this.loadSaleStations();
        this.saleStation = this.localStorageService.get('saleStation');
    }

    getUser() {
        const loginResponse = this.localStorageService.get('user') as LoginResponse;
        this.user = loginResponse.user;
    }

    get nameInitials() {
        const nameArray = this.user.name.split(' ');
        const firstInitial = nameArray[0].slice(0,1).toUpperCase();
        const secondInitial = nameArray[1].slice(0,1).toUpperCase();
        return  `${firstInitial}${secondInitial}`;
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
        if (this.sucursal) {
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
            });
        }
    }

}

