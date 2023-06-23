import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {Company} from "../model/company";
import {Observable} from "rxjs";
import { User } from '../model/user';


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
}
