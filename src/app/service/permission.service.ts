import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from "rxjs";
import { Permission } from '../model/permission';


@Injectable({
    providedIn: 'root'
})
export class PermissionService {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/profile';
    baseUrl2: string = environment.END_POINT + 'api/v1/permission';

    findAll(): Observable<Permission[]> {
        return this.http.get<Permission[]>(this.baseUrl);
    }

}
