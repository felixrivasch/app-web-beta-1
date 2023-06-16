import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {Company} from "../model/company";
import {Observable} from "rxjs";


@Injectable()
export class CompanyService {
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
        console.log('model: ', model);
        
        if (model.id === undefined) {
            return this.http.post(this.baseUrl, model);
        } else {
            return this.http.put(this.baseUrl, model);
        }
    }

    delete(id: number | undefined) {
        return this.http.delete(this.baseUrl + '/' + id);
    }


}
