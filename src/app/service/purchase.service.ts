import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Purchase} from "../model/purchase";
import {Page} from "../model/page";
import {PurchaseDetail} from "../model/purchase-detail";
import { GeneralExcel } from '../model/general-excel';
import { PurchaseExcel } from '../model/purchase-excel';
import { DownloadData } from '../model/download-data';

@Injectable()
export class PurchaseService implements DownloadData<Purchase>{
    constructor(private http: HttpClient) {
    }

    baseUrl: string = environment.END_POINT + 'api/v1/purchase';

    findById(id: number): Observable<Purchase> {
        return this.http.get<Purchase>(`${this.baseUrl}/${id}`);
    }

    findAllPage(params: any): Observable<Page<Purchase>>  {
        return this.http.get<Page<Purchase>>(`${this.baseUrl}?${params}`);
    }

    findAll(params: any): Observable<Purchase[]> {
        return this.http.get<Purchase[]>(`${this.baseUrl}/find-all?${params}`);
    }

    save(model: Purchase): Observable<Purchase> {
        if (model.id === undefined) {
            return this.http.post<Purchase>(`${this.baseUrl}`, model);
        } else {
            return this.http.put<Purchase>(`${this.baseUrl}`, model);
        }
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    findAllPageDetail(params: any): Observable<Page<PurchaseDetail>>  {
        return this.http.get<Page<PurchaseDetail>>(`${this.baseUrl}/detail?${params}`);
    }

    cancel(id: number, observation: string): Observable<any> {
        // const param = new HttpParams()
        // .set('observation', observation);
        // return this.http.delete(`${this.baseUrl}/cancel/${id}`, {params: param});
        return this.http.delete(`${this.baseUrl}/cancel/${id}?observation=${observation}`);
    }

    load(params: string, optionalValue?: any): Observable<Page<Purchase>> {
        return this.http.get<Page<Purchase>>(`${this.baseUrl}?${params}`);
    }
}
