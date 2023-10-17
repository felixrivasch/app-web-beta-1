import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from "rxjs";
import {ModuleAccess} from "../model/module-access";

@Injectable()
export class ModuleAccessService {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/module-access';

    findAll(): Observable<ModuleAccess[]> {
        return this.http.get<ModuleAccess[]> (this.baseUrl + '/find-all');
    }

    findAllPage(params: string) {
        return this.http.get(this.baseUrl + '?' + params);
    }

    findByCompany(): Observable<ModuleAccess[]> {
        return this.http.get<ModuleAccess[]> (this.baseUrl + '/find-by-company');
    }



}
