import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { Page } from '../model/page';
import { Spent } from '../model/spent';

@Injectable()
export class SpentService {

    constructor(private readonly http: HttpClient) { }

    private baseUrl: string = environment.END_POINT + 'api/v1/spent';

    findAllPage(params: any): Observable<Page<Spent>> {
        return this.http.get<Page<Spent>>(`${this.baseUrl}?${params}`);
    }

    save(spent: Spent): Observable<Spent> {
        return this.http.post<Spent>(`${this.baseUrl}`, spent);
    }
}
