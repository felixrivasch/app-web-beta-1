import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from "rxjs";
import {VoucherType} from "../model/voucher-type";


@Injectable()
export class VoucherTypeService {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/voucher-type';

    findAll(): Observable<VoucherType[]> {
        return this.http.get<VoucherType[]>(this.baseUrl);
    }
}
