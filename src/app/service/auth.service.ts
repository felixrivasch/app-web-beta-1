import {Observable} from 'rxjs';

import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {LoginResponse} from "../model/login-response";
import {LocalStorageService} from "./local-storage.service";

@Injectable()
export class AuthService {
    public loginResponse?: LoginResponse;

    constructor(private http: HttpClient, public localStorageService: LocalStorageService) {
    }

    baseUrl: string = environment.END_POINT + 'api/v1/auth/login';

    public login(username: string, password: string): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(this.baseUrl, {username: username, password: password});
    }

    public getToken(): string {
        this.loginResponse = new LoginResponse();
        this.loginResponse = this.localStorageService.get('user');
        if (this.loginResponse) {
            return this.loginResponse.tokenType + ' ' + this.loginResponse.accessToken;
        } else {
            return '';
        }
    }

    hasPermission(permission: string): boolean {
        const user = this.localStorageService.get('user')['user'];
        let permissions: [] = [];
        user.authorities.filter( (aut: any) => {
            // @ts-ignore
            return permissions.push(aut.authority);
        });
        return permissions.find(p => p === permission) !== undefined;
    }

}
