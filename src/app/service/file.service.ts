import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { CONTAINER } from '../enum/storage.enum';

@Injectable({
    providedIn: 'root'
})
export class FileService {

    constructor(private http: HttpClient) {
    }

    private baseUrl: string = environment.END_POINT + 'api/v1/storage';

    getUrlImage(file: FormData, container: CONTAINER) {
        const param = new HttpParams()
            .set('container', container);
        return this.http.post(`${this.baseUrl}/upload`, file, { params: param, responseType: 'text' });
    }
}
