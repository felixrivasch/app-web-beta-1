import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {environment} from "../../environments/environment";
import {Observable} from "rxjs";
import {Page} from "../model/page";
import {InventoryAdjusment} from "../model/inventory-adjusment";

@Injectable()
export class InventoryAdjusmentService {

    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/inventory-adjusment';


    findAllPage(params: any): Observable<Page<InventoryAdjusment>>  {
        return this.http.get<Page<InventoryAdjusment>>(`${this.baseUrl}?${params}`);
    }


}
