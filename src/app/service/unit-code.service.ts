import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from "rxjs";
import {UnitCode} from "../model/unit-code";

@Injectable()
export class UnitCodeService {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/unit-code';

    findAll():Observable<UnitCode[]> {
        return this.http.get<UnitCode[]>(this.baseUrl);
    }
}
