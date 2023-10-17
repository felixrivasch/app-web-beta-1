import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Page } from '../model/page';
import { CashRegister } from '../model/cash-register';
import {Observable} from "rxjs";
import { TotalMovements } from '../model/total-movements';
import { CashRegisterDetail } from '../model/cash-register-detail';

@Injectable({
    providedIn: 'root'
})
export class CashRegisterDetailService {

    baseUrl: string = environment.END_POINT + 'api/v1/cash-register-detail';

    constructor(private readonly http: HttpClient) { }

    findAllPage(params: any) {
        return this.http.get<Page<CashRegisterDetail>>(this.baseUrl + '?' + params);
    }

    findTotals(params: any) : Observable<TotalMovements>{
        return this.http.get<TotalMovements>(this.baseUrl + '/totales?' + params);
    }

    findAll(idCashRegister: number) {
        return this.http.get<CashRegisterDetail[]>(`${this.baseUrl}/find-all?id_cash_register=${idCashRegister}`);
    }
}
