import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FeePayment } from '../model/FeePayment';

@Injectable({
    providedIn: 'root'
})
export class AccountReceivableService {

    private baseUrl: string = `${environment.END_POINT}api/v1/account-receivable`;

    constructor(private readonly http: HttpClient) { }

    charge(feePayment: FeePayment) {
        return this.http.put<FeePayment>(this.baseUrl, feePayment);
    }

    cancelFeePayment(feePayment: FeePayment) {
        return this.http.put<FeePayment>(`${this.baseUrl}/restore-payment`, feePayment);
    }

     chargeById(id: number, sucursalId: number, idSaleStation: number) {
        const params = new HttpParams()
            .set('sucursal_id', sucursalId)
            .set('id_sale_station', idSaleStation);
        return this.http.patch<FeePayment>(`${this.baseUrl}/${id}`, null, {params: params});
    }
}
