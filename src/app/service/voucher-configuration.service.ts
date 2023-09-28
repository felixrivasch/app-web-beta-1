import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from "rxjs";
import {VoucherConfiguration} from "../model/voucher-configuration";
import { DownloadData } from '../model/download-data';
import { Page } from '../model/page';

@Injectable()
export class VoucherConfigurationService implements DownloadData<VoucherConfiguration> {
    constructor(private http: HttpClient) {
    }

    baseUrl: string = environment.END_POINT + 'api/v1/voucher-configuration';

    findAllPage(params: string): Observable<VoucherConfiguration[]> {
        return this.http.get<VoucherConfiguration[]>(this.baseUrl + '?' + params);
    }

    save(model: VoucherConfiguration) {
        if (model.id === undefined) {
            return this.http.post<VoucherConfiguration>(this.baseUrl, model);
        } else {
            return this.http.put<VoucherConfiguration>(this.baseUrl, model);
        }
    }

    delete(id: number) {
        return this.http.delete(this.baseUrl + '/' + id);
    }

    findBySucursalAndType(idSucursal: number, idVoucherType: number) {
        const param = new HttpParams()
            .set('sucursal_id', idSucursal)
            .set('voucher_type_id', idVoucherType);

        return this.http.get<VoucherConfiguration>(`${this.baseUrl}/find-sucursal-type`, {params: param});
    }

    load(params: string, optionalValue?: any): Observable<Page<VoucherConfiguration>> {
        return this.http.get<Page<VoucherConfiguration>>(this.baseUrl + '?' + params);
    }
}
