import {EventEmitter, Injectable, Output} from "@angular/core";
import {Sucursal} from "../model/sucursal";
import {SaleStation} from "../model/sale-station";
import { DocumentType } from "../model/document-type";
import { LocalStorageService } from "./local-storage.service";
import { AccessProfile } from "../model/access-profile";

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

    private _accessProfilesByCompany: AccessProfile[];
    @Output() changeAccessProfilesByCompany: EventEmitter<AccessProfile[]> = new EventEmitter();

    private _accessProfilesByIdCompany: AccessProfile[];
    @Output() changeProfilesByIdCompany: EventEmitter<AccessProfile[]> = new EventEmitter();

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

    get accessProfilesByCompany() {
        let accessProfilesByCompany: AccessProfile[];
        if (this._accessProfilesByCompany) {
            accessProfilesByCompany = this._accessProfilesByCompany;
        } else {
            accessProfilesByCompany = this.localStorageService.get('accessProfilesByCompany');
        }
        return accessProfilesByCompany;
    }
    set accessProfilesByCompany(accessProfilesByCompany) {
        this._accessProfilesByCompany = accessProfilesByCompany;
        this.localStorageService.set('accessProfilesByCompany', accessProfilesByCompany);
        this.changeAccessProfilesByCompany.emit(this._accessProfilesByCompany);
    }

    get accessProfilesByIdCompany() {
        let accessProfilesByIdCompany: AccessProfile[];
        if (this._accessProfilesByIdCompany) {
            accessProfilesByIdCompany = this._accessProfilesByIdCompany;
        } else {
            accessProfilesByIdCompany = this.localStorageService.get('accessProfilesByIdCompany');
        }
        return accessProfilesByIdCompany;
    }
    set accessProfilesByIdCompany(accessProfilesByIdCompany) {
        this._accessProfilesByIdCompany = accessProfilesByIdCompany;
        this.localStorageService.set('accessProfilesByIdCompany', accessProfilesByIdCompany);
        this.changeProfilesByIdCompany.emit(this._accessProfilesByIdCompany);
    }
}
