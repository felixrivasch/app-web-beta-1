import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {environment} from "../../environments/environment";
import {Observable} from "rxjs";
import {Page} from "../model/page";
import {Inventory} from "../model/inventory";
import {InventoryRecord} from "../model/inventory-record";
import { DownloadData } from '../model/download-data';

@Injectable()
export class InventoryService implements DownloadData<Inventory>{

    constructor(private http: HttpClient) {
    }

    private baseUrl: string = environment.END_POINT + 'api/v1/inventory';

    findById(id: number): Observable<Inventory> {
        return this.http.get<Inventory>(`${this.baseUrl}/${id}`);
    }

    findAllPage(params: any): Observable<Page<Inventory>>  {
        return this.http.get<Page<Inventory>>(`${this.baseUrl}?${params}`);
    }

    findInventoryRecordPage(params: any): Observable<Page<InventoryRecord>>  {
        return this.http.get<Page<InventoryRecord>>(`${this.baseUrl}/inventory-record?${params}`);
    }

    findAll(): Observable<Inventory[]> {
        return this.http.get<Inventory[]>(`${this.baseUrl}/find-all`);
    }


    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    load(params: string, optionalValue?: any): Observable<Page<Inventory>> {
        return this.http.get<Page<Inventory>>(`${this.baseUrl}?${params}`);
    }
}
