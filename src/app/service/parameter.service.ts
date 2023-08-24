import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Parameter } from '../model/parameter';

@Injectable()
export class ParameterService {
    
    baseUrl: string = environment.END_POINT + 'api/v1/parameter';

    constructor(private readonly http: HttpClient) {

    }

    findByCode(code: string) {
        return this.http.get<Parameter>(`${this.baseUrl}?code=${code}`);
    }
}
