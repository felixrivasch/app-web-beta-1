import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import { MenuItem } from 'primeng/api';
import { LayoutService } from "./service/app.layout.service";
import {Sucursal} from "../model/sucursal";
import {SucursalService} from "../service/sucursal.service";
import {Constants} from "../components/utilities/shared/constants";
import {LocalStorageService} from "../service/local-storage.service";
import {Router} from "@angular/router";

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html'
})
export class AppTopBarComponent implements OnInit {

    items!: MenuItem[];

    sucursals: Sucursal[] = [];
    sucursal: Sucursal;
    nameCompany: string;
    constructor(public layoutService: LayoutService, private readonly sucursalService: SucursalService,
                private readonly localStorageService: LocalStorageService, private router: Router) {

    }

    ngOnInit(): void {
        this.nameCompany = JSON.parse(localStorage.getItem('user')).user.nameCompany.toUpperCase();
        this.loadSucursals();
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

    changeSucursal(){
        this.localStorageService.set('sucursal', this.sucursal);
        this.sucursalService.setSucursal(this.sucursal);
    }

    exit(){
        this.localStorageService.clearStorage();
        this.router.navigate(['/auth']);
    }
}
