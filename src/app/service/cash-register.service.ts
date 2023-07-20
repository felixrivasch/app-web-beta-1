import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class CashRegisterService {

    baseUrl: string = environment.END_POINT + 'api/v1/cash-register';

    constructor(private readonly http: HttpClient) { }

    regiter(body: any) {
        const path = `${this.baseUrl}/open`;
        
        return this.http.post(path, body);
    }

    findAllPage(params: any) {
        return this.http.get(this.baseUrl + '?' + params);
    }
}
