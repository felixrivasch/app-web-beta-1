import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FeePayment } from '../model/FeePayment';
import { Observable } from 'rxjs';
import { Page } from '../model/page';
import { Sale } from '../model/sale';

@Injectable({
    providedIn: 'root'
})
export class AccountReceivableService {

    private baseUrl: string = `${environment.END_POINT}api/v1/account-receivable`;

    constructor(private readonly http: HttpClient) { }

    findAllPage(params: string): Observable<Page<Sale>>  {
        return this.http.get<Page<Sale>>(`${this.baseUrl}?${params}`);
    }

    charge(feePayment: FeePayment) {
        return this.http.put<FeePayment>(this.baseUrl, feePayment);
    }

    cancelFeePayment(feePayment: FeePayment) {
        return this.http.put<FeePayment>(`${this.baseUrl}/restore-payment`, feePayment);
    }

     chargeById(id: number, sucursalId: number, idSaleStation: number, datePaymentReceived: string) {
        let params = new HttpParams()
            .set('sucursal_id', sucursalId)
            .set('id_sale_station', idSaleStation);
        if (datePaymentReceived) {
            params = params.append('date_payment_received', datePaymentReceived);
        }

        return this.http.patch<FeePayment>(`${this.baseUrl}/${id}`, null, {params: params});
    }
}
