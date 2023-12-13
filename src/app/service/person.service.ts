import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Person } from '../model/person';
import { Reniec } from '../model/reniec';

@Injectable({
    providedIn: 'root'
})
export class PersonService {
    
    private baseUrl: string = `${environment.END_POINT}api/v1/person`;

    constructor(private http: HttpClient) {
    }

    findById(id: number) {
        return this.http.get(`${this.baseUrl}/${id}`);
    }

    findByUserId(userId: number) {
        return this.http.get<Person>(`${this.baseUrl}/find-by-user/${userId}`);
    }

    update(person: Person) {
        return this.http.put(`${this.baseUrl}`, person);
    }

    findByDocumentNumber(documentType: string, documentNumber: string) {
        const param = new HttpParams()
                    .set('document_type', documentType)
                    .set('document_number', documentNumber);
        return this.http.get<Reniec>(`${this.baseUrl}/find-document-number`, {params: param});
    }

}
