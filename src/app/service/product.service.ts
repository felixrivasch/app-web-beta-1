import {HttpClient, HttpParams} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {Product} from "../model/product";
import {Observable} from "rxjs";
import {Page} from "../model/page";
import { DownloadData } from '../model/download-data';
import { ProductExcel } from '../model/product-excel';
import { ProductType } from '../enum/product.enum';

@Injectable()
export class ProductService implements DownloadData<Product> {

    constructor(private http: HttpClient) {
    }

    baseUrl: string = environment.END_POINT + 'api/v1/product';

    findById(id: number): Observable<Product> {
        return this.http.get<Product>(`${this.baseUrl}/${id}`);
    }

    findAllPage(params: string): Observable<Page<Product>>  {
        return this.http.get<Page<Product>>(`${this.baseUrl}?${params}`);
    }

    findAll(params: any): Observable<Product[]> {
        return this.http.get<Product[]>(`${this.baseUrl}/find-all?${params}`);
    }

    save(model: Product): Observable<Product> {
        if (model.id === undefined) {
            return this.http.post<Product>(`${this.baseUrl}`, model);
        } else {
            return this.http.put<Product>(`${this.baseUrl}`, model);
        }
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    generateCode() {
        return this.http.get(this.baseUrl + '/generate-code-product', { responseType: 'text'});
    }

    findByName(name: string, productType: ProductType): Observable<Product[]> {
        const params = new HttpParams()
                    .set('name', name)
                    .set('product_type', ProductType[productType]);
        return this.http.get<Product[]>(`${this.baseUrl}/find-by-name`, {params: params});
    }

    getUrlImage(file: any) {
        return this.http.post<{message: string, code: boolean}>(`${this.baseUrl}/upload`, file);
    }

    findSpent(params: string) {
        return this.http.get<Page<Product>>(`${this.baseUrl}/find-spent?${params}`);
    }

    load(params: string, optionalValue?: any): Observable<Page<Product>> {
        return this.http.get<Page<Product>>(`${this.baseUrl}?${params}`);
    }

}
