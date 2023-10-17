import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import {HttpClient} from '@angular/common/http';
import {Profile} from "../model/profile.model";
import {Observable} from "rxjs";


@Injectable()
export class ProfileService {
    constructor(private http: HttpClient) {
    }
    baseUrl: string = environment.END_POINT + 'api/v1/profile';
    baseUrl2: string = environment.END_POINT + 'api/v1/permission';

    findAll(): Observable<Profile[]> {
        return this.http.get<Profile[]>(this.baseUrl);
    }

    findAllPage(params: string): Observable<Profile[]> {
        return this.http.get<Profile[]>(this.baseUrl + '/findAllPage?' + params);
    }

    save(model: Profile) {
        if (model.id === undefined) {
            return this.http.post(this.baseUrl, model);
        } else {
            return this.http.put(this.baseUrl, model);
        }
    }

    delete(id: number) {
        return this.http.delete(this.baseUrl + '/' + id);
    }
    permisosRouter(){
        return this.http.get(this.baseUrl2 + '/routes')
    }


}
