import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from "rxjs";
import {Ubigee} from "../model/ubigee";


@Injectable()
export class UbigeeService {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/ubigee';

    findCity(filter: any): Observable<Ubigee[]> {
        return this.http.get<Ubigee[]>(`${this.baseUrl}/cities?filter=${filter}`);
    }

    getCity(params: any): Observable<Ubigee> {
        return this.http.get<Ubigee>(`${this.baseUrl}/city?${params}`);
    }

}
