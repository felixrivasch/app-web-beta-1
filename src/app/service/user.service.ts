import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {environment} from 'src/environments/environment';
import {Observable} from "rxjs";
import {User} from "../model/user";
import {PasswordRequest} from "../model/password-request";

@Injectable()
export class UserService {

    constructor(private http: HttpClient) { }
    baseUrl: string = environment.END_POINT + 'api/v1/user';

    findAll() {
        return this.http.get(this.baseUrl);
    }

    findAllPage(params: string): Observable<User[]> {
        return this.http.get<User[]>(this.baseUrl + '?' + params);
    }

    save(model: User) {
        console.log('model: ', model);
        
        if (model.id === undefined) {
            return this.http.post<User>(this.baseUrl, model);
        } else {
            return this.http.put<User>(this.baseUrl, model);
        }
    }

    delete(id: number) {
        return this.http.delete(this.baseUrl + '/' + id);
    }

    changePassword(request: PasswordRequest) {
        return this.http.post(this.baseUrl + '/change-password', request);
    }

    restorePassword(id: number) {
        return this.http.patch(this.baseUrl + '/restore-password/'+ id, null);
    }
}
