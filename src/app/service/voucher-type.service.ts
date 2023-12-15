import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from "rxjs";
import {VoucherType} from "../model/voucher-type";


@Injectable()
export class VoucherTypeService {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/voucher-type';

    findAll(): Observable<VoucherType[]> {
        return this.http.get<VoucherType[]>(this.baseUrl);
    }

    findBySucursal(idSucursal: number): Observable<VoucherType[]> {
        const param = new HttpParams().set('id_sucursal', idSucursal);
        return this.http.get<VoucherType[]>(`${this.baseUrl}/find-by-sucursal`, {params: param});
    }
    
}
