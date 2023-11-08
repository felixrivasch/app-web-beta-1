import {EventEmitter, Injectable, Output} from "@angular/core";
import {Sucursal} from "../model/sucursal";
import {SaleStation} from "../model/sale-station";

@Injectable({providedIn: 'root'})
export class ConfigService {

    @Output() sucursal: Sucursal
    @Output() change: EventEmitter<Sucursal> = new EventEmitter();

    private saleStation: SaleStation;
    @Output() changeSaleStation: EventEmitter<SaleStation> = new EventEmitter();

    setSucursal(sucursal:Sucursal) {
        this.sucursal = sucursal;
        this.change.emit(sucursal);

    }

    getSucursal() {
        return this.sucursal;
    }


    setSaleStation(saleStation: SaleStation) {
        this.saleStation = saleStation;
        this.changeSaleStation.emit(saleStation);
    }

    getSaleStation() {
        return this.saleStation;
    }
}
