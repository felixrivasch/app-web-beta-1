import {Observable} from 'rxjs';
import {EventEmitter, Injectable, Output} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Page} from "../model/page";
import {SaleStation} from "../model/sale-station";
import { DownloadData } from '../model/download-data';

@Injectable()
export class SaleStationService implements DownloadData<SaleStation> {
    private saleStation: SaleStation;
    @Output() change: EventEmitter<SaleStation> = new EventEmitter();
    constructor(private http: HttpClient) {
    }

    baseUrl: string = environment.END_POINT + 'api/v1/sale-station';

    findById(id: number): Observable<SaleStation> {
        return this.http.get<SaleStation>(`${this.baseUrl}/${id}`);
    }

    findAllPage(params: any): Observable<Page<SaleStation>>  {
        return this.http.get<Page<SaleStation>>(`${this.baseUrl}?${params}`);
    }

    findByIdSucursal(idSucursal: number): Observable<SaleStation[]> {
        const param = new HttpParams().set('sucursal_id', idSucursal);
        return this.http.get<SaleStation[]>(`${this.baseUrl}/find-all`, {params: param});
    }

    findAll(): Observable<SaleStation[]> {
        return this.http.get<SaleStation[]>(`${this.baseUrl}/find-all`);
    }

    save(model: SaleStation): Observable<SaleStation> {
        if (model.id === undefined) {
            return this.http.post<SaleStation>(`${this.baseUrl}`, model);
        } else {
            return this.http.put<SaleStation>(`${this.baseUrl}`, model);
        }
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }


    setSaleStation(saleStation: SaleStation) {
        this.saleStation = saleStation;
        this.change.emit(saleStation);
    }

    getSaleStation() {
        return this.saleStation;
    }

    load(params: string, optionalValue?: any): Observable<Page<SaleStation>> {
        return this.http.get<Page<SaleStation>>(`${this.baseUrl}?${params}`);
    }

}
