import {HttpClient, HttpParams} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {environment} from "../../environments/environment";
import {Observable} from "rxjs";
import {Page} from "../model/page";
import {Customer} from "../model/customer";
import { DownloadData } from '../model/download-data';

@Injectable()
export class CustomerService implements DownloadData<Customer> {

    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/customer';

    findById(id: number): Observable<Customer> {
        return this.http.get<Customer>(`${this.baseUrl}/${id}`);
    }

    findAllPage(params: any): Observable<Page<Customer>>  {
        return this.http.get<Page<Customer>>(`${this.baseUrl}?${params}`);
    }

    findAll(): Observable<Customer[]> {
        return this.http.get<Customer[]>(`${this.baseUrl}/find-all`);
    }

    save(model: Customer): Observable<Customer> {
        if (model.id === undefined) {
            return this.http.post<Customer>(`${this.baseUrl}`, model);
        } else {
            return this.http.put<Customer>(`${this.baseUrl}`, model);
        }
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    findByName(name: string): Observable<Customer[]> {
        const param = new HttpParams()
                        .set('name', name);
        return this.http.get<Customer[]>(`${this.baseUrl}/find-by-name`, {params: param});
    }

    load(params: string, optionalValue?: any): Observable<Page<Customer>> {
        return this.http.get<Page<Customer>>(`${this.baseUrl}?${params}`);
    }
}
