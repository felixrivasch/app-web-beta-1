import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from "rxjs";
import {VoucherConfiguration} from "../model/voucher-configuration";

@Injectable()
export class VoucherConfigurationService {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/voucher-configuration';

    findAllPage(params: string): Observable<VoucherConfiguration[]> {
        return this.http.get<VoucherConfiguration[]>(this.baseUrl + '?' + params);
    }

    save(model: VoucherConfiguration) {
        if (model.id === undefined) {
            return this.http.post<VoucherConfiguration>(this.baseUrl, model);
        } else {
            return this.http.put<VoucherConfiguration>(this.baseUrl, model);
        }
    }

    delete(id: number) {
        return this.http.delete(this.baseUrl + '/' + id);
    }
}
