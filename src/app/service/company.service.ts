import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Company} from "../model/company";
import {Observable} from "rxjs";
import { User } from '../model/user';
import { DownloadData } from '../model/download-data';
import { Page } from '../model/page';


@Injectable()
export class CompanyService implements DownloadData<Company> {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/company';

    findById() {
        return this.http.get(this.baseUrl + '/{id}');
    }

    findAllPage(params: any): Observable<Company[]> {
        return this.http.get<Company[]>(this.baseUrl + '?' + params);
    }

    findAll():Observable<Company[]> {
        return this.http.get<Company[]> (this.baseUrl + '/find-all');
    }

    save(model: Company | undefined) {
        // @ts-ignore
        if (model.id === undefined) {
            return this.http.post<Company>(this.baseUrl, model);
        } else {
            return this.http.put<Company>(this.baseUrl, model);
        }
    }

    delete(id: number | undefined) {
        return this.http.delete(this.baseUrl + '/' + id);
    }

    saveUser(user: User) {
        return this.http.post<User>(this.baseUrl + '/save-user', user);
    }

    load(params: string) {
        return this.http.get<Page<Company>>(this.baseUrl + '?' + params);
    }

    renewSubsription(company: {id: number, serviceStartDate: string, serviceEndDate: string}) {
        const param = new HttpParams().set('id_company', company.id)
                    .set('service_star_date', company.serviceStartDate)
                    .set('service_end_date', company.serviceEndDate);
        return this.http.put<Company>(this.baseUrl + '/renew-subscription', null, {params: param});
    }

    getUrlImage(file: FormData) {
        return this.http.post<{message: string, code: boolean}>(`${this.baseUrl}/upload`, file);
    }
}
