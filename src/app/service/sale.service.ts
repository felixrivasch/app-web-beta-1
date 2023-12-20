import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Page } from "../model/page";
import { Sale } from '../model/sale';
import { SaleDetail } from '../model/sale-detail';
import { DownloadData } from '../model/download-data';

@Injectable({
    providedIn: 'root'
})
export class SaleService implements DownloadData<Sale> {
    constructor(private http: HttpClient) {
    }

    private baseUrl: string = environment.END_POINT + 'api/v1/sale';

    findById(id: number): Observable<Sale> {
        return this.http.get<Sale>(`${this.baseUrl}/${id}`);
    }

    findAllPage(params: any): Observable<Page<Sale>> {
        return this.http.get<Page<Sale>>(`${this.baseUrl}?${params}`);
    }

    findAll(params: any): Observable<Sale[]> {
        return this.http.get<Sale[]>(`${this.baseUrl}/find-all?${params}`);
    }

    save(model: Sale): Observable<Sale> {
        if (model.id === undefined) {
            return this.http.post<Sale>(`${this.baseUrl}`, model);
        } else {
            return this.http.put<Sale>(`${this.baseUrl}`, model);
        }
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    findAllPageDetail(params: any): Observable<Page<SaleDetail>> {
        return this.http.get<Page<SaleDetail>>(`${this.baseUrl}/detail?${params}`);
    }

    cancel(id: number, observation: string): Observable<any> {
        // const param = new HttpParams()
        // .set('observation', observation);
        // return this.http.delete(`${this.baseUrl}/cancel/${id}`, {params: param});
        return this.http.delete(`${this.baseUrl}/cancel/${id}?observation=${observation}`);
    }

    load(params: string, optionalValue?: any): Observable<Page<Sale>> {
        return this.http.get<Page<Sale>>(`${this.baseUrl}?${params}`);
    }

}
