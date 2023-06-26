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
        return this.http.get<DocumentType[]>(this.baseUrl)
        .pipe(
            map(documentTypes => {
                documentTypes = documentTypes.map(docuementType => {
                    let requiredLength = 1;
                    switch (docuementType.id) {
                        case 1:
                            requiredLength = 8
                            break;
                        case 2:
                            requiredLength = 12
                            break;
                        case 3:
                            requiredLength = 11
                            break;
                        default:
                            break;
                    }
                    return {...docuementType, requiredLength}
                })
                return documentTypes;
            })
        );
    }
}
