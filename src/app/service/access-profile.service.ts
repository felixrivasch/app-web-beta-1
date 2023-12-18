import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient, HttpParams} from '@angular/common/http';
import {AccessProfile} from "../model/access-profile";
import {Observable} from "rxjs";
import {Page} from "../model/page";
import { DownloadData } from '../model/download-data';

@Injectable()
export class AccessProfileService implements DownloadData<AccessProfile>{
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/access-profile';

    findByCompany() {
        return this.http.get<AccessProfile[]>(this.baseUrl + '/company');
    }

    findByIdCompany(idCompany: number) {
        const param = new HttpParams().set('id_company', idCompany);
        return this.http.get<AccessProfile[]>(this.baseUrl + '/company', {params: param});
    }

    findAllPage(params: any): Observable<Page<AccessProfile>> {
        return this.http.get<Page<AccessProfile>>(this.baseUrl + '?' + params);
    }

    save(model: AccessProfile) {
        if (model.id === undefined) {
            return this.http.post(this.baseUrl, model);
        } else {
            return this.http.put(this.baseUrl, model);
        }
    }

    delete(id: number) {
        return this.http.delete(this.baseUrl + '/' + id);
    }

    load(params: string, optionalValue?: any): Observable<Page<AccessProfile>> {
        return this.http.get<Page<AccessProfile>>(this.baseUrl + '?' + params);
    }
}
