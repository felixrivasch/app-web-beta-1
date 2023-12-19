import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {environment} from 'src/environments/environment';
import {Observable} from "rxjs";
import {User} from "../model/user";
import {PasswordRequest} from "../model/password-request";
import { DownloadData } from '../model/download-data';
import { Page } from '../model/page';

@Injectable()
export class UserService implements DownloadData<User> {

    constructor(private http: HttpClient) { }
    private baseUrl: string = environment.END_POINT + 'api/v1/user';

    findAll() {
        return this.http.get(this.baseUrl);
    }

    findById(id: number) {
        return this.http.get(`${this.baseUrl}/${id}`);
    }

    findAllPage(params: string): Observable<User[]> {
        return this.http.get<User[]>(this.baseUrl + '?' + params);
    }

    save(model: User) {
        if (model.id === undefined) {
            return this.http.post<User>(this.baseUrl, model);
        } else {
            return this.http.put<User>(this.baseUrl, model);
        }
    }

    update(model: User) {
        return this.http.put<User>(this.baseUrl, model);
    }

    updatePersonalInfo(model: User) {
        return this.http.put<User>(`${this.baseUrl}/personal-info`, model);
    }

    delete(id: number) {
        return this.http.delete(this.baseUrl + '/' + id);
    }

    changePassword(request: PasswordRequest) {
        return this.http.post(`${this.baseUrl}/change-password`, request);
    }

    restorePassword(id: number) {
        return this.http.patch(this.baseUrl + '/restore-password/'+ id, null);
    }

    load(params: string) {
        return this.http.get<Page<User>>(this.baseUrl + '?' + params);
    }
}
