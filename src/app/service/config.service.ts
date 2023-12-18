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
        return documentsType = this._documentsType ? this._documentsType : this.localStorageService.get('documentsType')
    }
    set documentsType(documentsType) {
        this._documentsType = documentsType;
        this.localStorageService.set('documentsType', documentsType);
        this.changeDocumentsType.emit(this._documentsType);
    }

    get sucursalsByCompany() {
        return this._sucursalsByCompany ? this._sucursalsByCompany 
                                        : this.localStorageService.get('sucursalsByCompany') as Sucursal[];
    }
    set sucursalsByCompany(sucursals) {
        this._sucursalsByCompany = sucursals;
        this.localStorageService.set('sucursalsByCompany', sucursals);
        this.changeSucursals.emit(this._sucursalsByCompany);
    }

    get sucursalsByIdCompany() {
        return this._sucursalsByIdCompany ? this._sucursalsByIdCompany 
                                        : this.localStorageService.get('sucursalsByIdCompany') as Sucursal[];
    }
    set sucursalsByIdCompany(sucursalsByIdCompany) {
        this._sucursalsByIdCompany = sucursalsByIdCompany;
        this.localStorageService.set('sucursalsByIdCompany', sucursalsByIdCompany);
        this.changeSucursalsByIdCompany.emit(this._sucursalsByIdCompany);
    }

    get accessProfilesByCompany() {
        return this._accessProfilesByCompany ? this._accessProfilesByCompany 
                                            : this.localStorageService.get('accessProfilesByCompany') as AccessProfile[];
    }
    set accessProfilesByCompany(accessProfilesByCompany) {
        this._accessProfilesByCompany = accessProfilesByCompany;
        this.localStorageService.set('accessProfilesByCompany', accessProfilesByCompany);
        this.changeAccessProfilesByCompany.emit(this._accessProfilesByCompany);
    }

    get accessProfilesByIdCompany() {
        return this._accessProfilesByIdCompany  ? this._accessProfilesByIdCompany
                                                : this.localStorageService.get('accessProfilesByIdCompany') as AccessProfile[];
    }
    set accessProfilesByIdCompany(accessProfilesByIdCompany) {
        this._accessProfilesByIdCompany = accessProfilesByIdCompany;
        this.localStorageService.set('accessProfilesByIdCompany', accessProfilesByIdCompany);
        this.changeProfilesByIdCompany.emit(this._accessProfilesByIdCompany);
    }
}
