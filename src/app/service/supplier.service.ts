import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Page} from "../model/page";
import {Supplier} from "../model/supplier";
import { DownloadData } from '../model/download-data';


@Injectable()
export class SupplierService implements DownloadData<Supplier> {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/supplier';

    findById(id: number): Observable<Supplier> {
        return this.http.get<Supplier>(`${this.baseUrl}/${id}`);
    }

    findAllPage(params: any): Observable<Page<Supplier>>  {
        return this.http.get<Page<Supplier>>(`${this.baseUrl}?${params}`);
    }

    findAll(): Observable<Supplier[]> {
        return this.http.get<Supplier[]>(`${this.baseUrl}/find-all`);
    }

    save(model: Supplier): Observable<Supplier> {
        if (model.id === undefined) {
            return this.http.post<Supplier>(`${this.baseUrl}`, model);
        } else {
            return this.http.put<Supplier>(`${this.baseUrl}`, model);
        }
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    findByName(name: string): Observable<Supplier[]> {
        const param = new HttpParams().set('name', name);
        return this.http.get<Supplier[]>(`${this.baseUrl}/find-by-name`, {params: param});
    }

    load(params: string, optionalValue?: any): Observable<Page<Supplier>> {
        return this.http.get<Page<Supplier>>(`${this.baseUrl}?${params}`);
    }
}
