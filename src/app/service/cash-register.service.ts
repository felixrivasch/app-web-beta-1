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

    regiter(body: any) {
        const path = `${this.baseUrl}/open`;

        return this.http.post(path, body);
    }

    findAllPage(params: any) {
        return this.http.get<Page<CashRegister>>(this.baseUrl + '?' + params);
    }

    findActive(params: any) : Observable<CashRegister>{
        return this.http.get<CashRegister>(this.baseUrl + '/active-cash-register?' + params);
    }

    closed(body: any, cash_register_id: number) {
        const httpParams = new HttpParams()
                            .set('cash_register_id', 1);
        // return this.http.patch(`${this.baseUrl}/open`, body, {params: param})
    }
}
