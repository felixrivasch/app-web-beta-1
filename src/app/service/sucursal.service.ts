import {Observable} from 'rxjs';
import {EventEmitter, Injectable, Output} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Sucursal} from "../model/sucursal";
import {Page} from "../model/page";
import { DownloadData } from '../model/download-data';
import { SucursalExcel } from '../model/sucursal-excel';

@Injectable({
    providedIn: 'root'
})
export class SucursalService implements DownloadData<Sucursal>{
    private sucursal: Sucursal;
    @Output() change: EventEmitter<Sucursal> = new EventEmitter();
    constructor(private http: HttpClient) {
    }

    baseUrl: string = environment.END_POINT + 'api/v1/sucursal';

    findById(id: number): Observable<Sucursal> {
        return this.http.get<Sucursal>(`${this.baseUrl}/${id}`);
    }

    findAllPage(params: any): Observable<Page<Sucursal>>  {
        return this.http.get<Page<Sucursal>>(`${this.baseUrl}?${params}`);
    }

    findAllByIdCompany(idCompany: number): Observable<Sucursal[]> {
        const param = new HttpParams().set('id_company', idCompany);
        return this.http.get<Sucursal[]>(`${this.baseUrl}/find-all`, {params: param});
    }

    findAllByCompany(): Observable<Sucursal[]> {
        return this.http.get<Sucursal[]>(`${this.baseUrl}/find-all`);
    }

    save(model: Sucursal): Observable<Sucursal> {
        if (model.id === undefined) {
            return this.http.post<Sucursal>(`${this.baseUrl}`, model);
        } else {
            return this.http.put<Sucursal>(`${this.baseUrl}`, model);
        }
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    findAllByUser(): Observable<Sucursal[]> {
        return this.http.get<Sucursal[]>(`${this.baseUrl}/find-all-user`);
    }


    setSucursal(sucursal: Sucursal) {
        this.sucursal = sucursal;
        this.change.emit(sucursal);
    }

    getSucursal() {
        return this.sucursal;
    }

    load(params: string, optionalValue?: any): Observable<Page<Sucursal>> {
        throw new Error('Method not implemented.');
    }
}
