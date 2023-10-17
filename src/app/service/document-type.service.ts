import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable, map} from "rxjs";
import {DocumentType} from "../model/document-type";


@Injectable()
export class DocumentTypeService {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/document-type';

    findAll(): Observable<DocumentType[]> {
        return this.http.get<DocumentType[]>(this.baseUrl);
    }
}
