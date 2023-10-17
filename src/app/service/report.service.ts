import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { map } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ReportService {
    baseUrl: string = `${environment.END_POINT}api/v1/report`;

    constructor(private readonly http: HttpClient) { }

    exportVoucherPdf(saleId: number) {
        const param = new HttpParams().set('sale_id', saleId);

        return this.http.get(`${this.baseUrl}/export-voucher-pdf`, {
            params: param,
            responseType: 'blob'
        }).pipe(
            map(
                data => {
                    let url = window.URL.createObjectURL(new Blob([data], {type: 'application/pdf'}));
                    window.open(url);
                }
            )
        );

        
    }
}
