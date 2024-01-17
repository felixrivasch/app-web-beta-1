import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { Page } from '../model/page';
import { Spent } from '../model/spent';
import { SpentDetail } from '../model/spent-detail';

@Injectable()
export class SpentService {

    constructor(private readonly http: HttpClient) { }

    private baseUrl: string = environment.END_POINT + 'api/v1/spent';

    findAllPage(params: any): Observable<Page<Spent>> {
        return this.http.get<Page<Spent>>(`${this.baseUrl}?${params}`);
    }

    findAllPageDetail(params: any): Observable<Page<SpentDetail>> {
        return this.http.get<Page<SpentDetail>>(`${this.baseUrl}/detail?${params}`);
    }

    save(spent: Spent): Observable<Spent> {
        return this.http.post<Spent>(`${this.baseUrl}`, spent);
    }

    cancel(id: number, observation: string): Observable<any> {
        const param = new HttpParams()
        .set('observation', observation);
        return this.http.delete(`${this.baseUrl}/cancel/${id}`, {params: param});
        // return this.http.delete(`${this.baseUrl}/cancel/${id}?observation=${observation}`);
    }
}
