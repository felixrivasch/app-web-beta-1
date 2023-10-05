import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { DashboardResponse } from '../model/dashboard-response';
import { ReportSalePurchase } from '../model/purchase-sale';

@Injectable({
    providedIn: 'root'
})
export class DashboardService {

    private readonly baseUrl: string = `${environment.END_POINT}api/v1/dashboard`;

    constructor(private readonly http: HttpClient) { }

    findSummary(sucursalId: number) {
        const param = new HttpParams()
                        .set('sucursal_id', sucursalId);

        return this.http.get<DashboardResponse>(`${this.baseUrl}/summary`, {params: param});
    }

    findBestSale(sucursalId: number) {
        const param = new HttpParams()
                        .set('sucursal_id', sucursalId);
        return this.http.get<DashboardResponse[]>(`${this.baseUrl}/best-sale`, {params: param});
    }

    findPurchaseSale(sucursalId: number, year: number) {
        const param = new HttpParams()
                        .set('sucursal_id', sucursalId)
                        .set('year', year);
        return this.http.get<ReportSalePurchase>(`${this.baseUrl}/sale-purchase`, {params: param});
    }

    findPurchaseSaleMonth(sucursalId: number, year: number, month: number) {
        const param = new HttpParams()
                        .set('sucursal_id', sucursalId)
                        .set('year', year)
                        .set('month', month);
        return this.http.get<ReportSalePurchase>(`${this.baseUrl}/sale-purchase-month`, {params: param});
    }

    findRecurringCustomers() {
        return this.http.get<DashboardResponse[]>(`${this.baseUrl}/best-customer`);
    }
}
