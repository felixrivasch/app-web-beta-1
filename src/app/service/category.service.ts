import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {Category} from "../model/category";
import {Page} from "../model/page";
import { DownloadData } from '../model/download-data';


@Injectable()
export class CategoryService implements DownloadData<Category>{
    constructor(private http: HttpClient) {
    }

    baseUrl: string = environment.END_POINT + 'api/v1/category';

    findById(id: number): Observable<Category> {
        return this.http.get<Category>(`${this.baseUrl}/${id}`);
    }

    findAllPage(params: any): Observable<Page<Category>>  {
        return this.http.get<Page<Category>>(`${this.baseUrl}?${params}`);
    }

    findAll(): Observable<Category[]> {
        return this.http.get<Category[]>(`${this.baseUrl}/find-all`);
    }

    save(model: Category): Observable<Category> {
        if (model.id === undefined) {
            return this.http.post<Category>(`${this.baseUrl}`, model);
        } else {
            return this.http.put<Category>(`${this.baseUrl}`, model);
        }
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    load(params: string, optionalValue?: any): Observable<Page<Category>> {
        return this.http.get<Page<Category>>(`${this.baseUrl}?${params}`);
    }
}
