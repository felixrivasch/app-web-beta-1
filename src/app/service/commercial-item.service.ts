import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from "rxjs";
import {CommercialItem} from "../model/commercial-item";

@Injectable()
export class CommercialItemService {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/commercial-item';

    findAll(): Observable<CommercialItem[]> {
        return this.http.get<CommercialItem[]>(this.baseUrl);
    }


}
