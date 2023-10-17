import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


@Injectable()
export class PhotoService {

    constructor(private http: HttpClient) { }

}
