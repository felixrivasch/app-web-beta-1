import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from "rxjs";
import {UnitCode} from "../model/unit-code";
import {User} from "../model/user";
import {Page} from "../model/page";

@Injectable()
export class UnitCodeService {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/unit-code';

    findAll():Observable<UnitCode[]> {
        return this.http.get<UnitCode[]>(`${this.baseUrl}/find-all`);
    }

    findAllPage(params: any): Observable<Page<UnitCode>>  {
        return this.http.get<Page<UnitCode>>(`${this.baseUrl}?${params}`);
    }

    save(model: UnitCode) {
        if (model.id === undefined) {
            return this.http.post<User>(this.baseUrl, model);
        } else {
            return this.http.put<User>(this.baseUrl, model);
        }
    }

    delete(id: number) {
        return this.http.delete(this.baseUrl + '/' + id);
    }
}
