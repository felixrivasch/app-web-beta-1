import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Page } from "../model/page";
import { DownloadData } from '../model/download-data';
import { Brand } from '../model/brand';

@Injectable()
export class BrandService implements DownloadData<Brand>{
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/brand';

    findById(id: number): Observable<Brand> {
        return this.http.get<Brand>(`${this.baseUrl}/${id}`);
    }

    findAllPage(params: any): Observable<Page<Brand>> {
        return this.http.get<Page<Brand>>(`${this.baseUrl}?${params}`);
    }

    findAll(): Observable<Brand[]> {
        return this.http.get<Brand[]>(`${this.baseUrl}/find-all`);
    }

    save(model: Brand): Observable<Brand> {
        if (model.id === undefined) {
            return this.http.post<Brand>(`${this.baseUrl}`, model);
        } else {
            return this.http.put<Brand>(`${this.baseUrl}`, model);
        }
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    load(params: string, optionalValue?: any): Observable<Page<Brand>> {
        return this.http.get<Page<Brand>>(`${this.baseUrl}?${params}`);
    }
}
