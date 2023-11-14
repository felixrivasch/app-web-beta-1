import {Observable} from 'rxjs';

import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient, HttpParams} from '@angular/common/http';
import {LoginResponse} from "../model/login-response";
import {LocalStorageService} from "./local-storage.service";
import { PasswordRequest } from '../model/password-request';

@Injectable()
export class AuthService {
    public loginResponse?: LoginResponse;

    constructor(private http: HttpClient, public localStorageService: LocalStorageService) {
    }

    baseUrl: string = environment.END_POINT + 'api/v1/auth';

    public login(username: string, password: string): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.baseUrl}/login`, {username: username, password: password});
    }

    public getToken(): string {
        this.loginResponse = {};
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

    public validateCode(activationCode: string) {
        const param = new HttpParams()
            .set('active_code', activationCode);

        return this.http.post<boolean>(`${this.baseUrl}/validate-code`, null, {params:param});
    }

    public activateAccount(activationCode: PasswordRequest) {
        return this.http.post<boolean>(`${this.baseUrl}/active-user`, activationCode);
    }
}
