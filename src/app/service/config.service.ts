import {EventEmitter, Injectable, Output} from "@angular/core";
import {Sucursal} from "../model/sucursal";
import {SaleStation} from "../model/sale-station";
import { DocumentType } from "../model/document-type";
import { LocalStorageService } from "./local-storage.service";

@Injectable({providedIn: 'root'})
export class ConfigService {

    private sucursal: Sucursal
    @Output() change: EventEmitter<Sucursal> = new EventEmitter();

    private saleStation: SaleStation;
    @Output() changeSaleStation: EventEmitter<SaleStation> = new EventEmitter();

    private _documentsType: DocumentType[];
    @Output() changeDocumentsType: EventEmitter<DocumentType[]> = new EventEmitter();

    private _sucursalsByCompany: Sucursal[];
    @Output() changeSucursals: EventEmitter<Sucursal[]> = new EventEmitter();

    private _sucursalsByIdCompany: Sucursal[];
    @Output() changeSucursalsByIdCompany: EventEmitter<Sucursal[]> = new EventEmitter();

    constructor(private readonly localStorageService: LocalStorageService) {

    }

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

    get documentsType() {
        let documentsType: DocumentType[];
        if (this._documentsType) {
            documentsType = this._documentsType;
        } else {
            documentsType = this.localStorageService.get('documentsType');
        }
        return documentsType;
    }
    set documentsType(documentsType) {
        this._documentsType = documentsType;
        this.localStorageService.set('documentsType', documentsType);
        this.changeDocumentsType.emit(this._documentsType);
    }

    get sucursalsByCompany() {
        let sucursals: Sucursal[];
        if (this._sucursalsByCompany) {
            sucursals = this._sucursalsByCompany;
        } else {
            sucursals = this.localStorageService.get('sucursalsByCompany');
        }
        return sucursals;
    }
    set sucursalsByCompany(sucursals) {
        this._sucursalsByCompany = sucursals;
        this.localStorageService.set('sucursalsByCompany', sucursals);
        this.changeSucursals.emit(this._sucursalsByCompany);
    }

    get sucursalsByIdCompany() {
        let sucursalsByIdCompany: Sucursal[];
        if (this._sucursalsByIdCompany) {
            sucursalsByIdCompany = this._sucursalsByIdCompany;
        } else {
            sucursalsByIdCompany = this.localStorageService.get('sucursalsByIdCompany');
        }
        return sucursalsByIdCompany;
    }
    set sucursalsByIdCompany(sucursalsByIdCompany) {
        this._sucursalsByIdCompany = sucursalsByIdCompany;
        this.localStorageService.set('sucursalsByIdCompany', sucursalsByIdCompany);
        this.changeSucursalsByIdCompany.emit(this._sucursalsByIdCompany);
    }
}
