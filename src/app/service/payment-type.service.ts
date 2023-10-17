import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { PaymentType } from '../model/payment-type';
import { Page } from '../model/page';

@Injectable({
    providedIn: 'root'
})
export class PaymentTypeService {
    baseUrl: string = `${environment.END_POINT}api/v1/payment-type`;
    constructor(private readonly http: HttpClient) { }

    save(body: PaymentType) {
        return this.http.post<PaymentType>(`${this.baseUrl}`, body);
    }

    findPage(params: string) {
        return this.http.get<Page<PaymentType>>(`${this.baseUrl}?${params}`);
    }
}
