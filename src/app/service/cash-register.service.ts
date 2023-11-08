import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Page } from '../model/page';
import { CashRegister } from '../model/cash-register';
import {Observable} from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class CashRegisterService {

    baseUrl: string = environment.END_POINT + 'api/v1/cash-register';

    constructor(private readonly http: HttpClient) { }

    register(body: any) : Observable<CashRegister>{
        const path = `${this.baseUrl}/open`;
        return this.http.post<CashRegister>(path, body);
    }

    findAllPage(params: any) {
        return this.http.get<Page<CashRegister>>(this.baseUrl + '?' + params);
    }

    findActive(params: any) : Observable<CashRegister>{
        return this.http.get<CashRegister>(this.baseUrl + '/active-cash-register?' + params);
    }

    closed(body: any, cash_register_id: number): Observable<CashRegister> {
        const httpParams = new HttpParams()
                            .set('cash_register_id', cash_register_id);
         return this.http.patch<CashRegister>(`${this.baseUrl}/close`, body, {params: httpParams})
    }

    findBySucursalAndCashRegister(sucursalId: number, cashRegisterId: number, status: boolean) {
        const httpParams = new HttpParams()
            .set('id_sucursal', sucursalId)
            .set('id_sale_station', cashRegisterId);
        return this.http.get<CashRegister>(`${this.baseUrl}/cash-register-open`, {params: httpParams});
    }
}
