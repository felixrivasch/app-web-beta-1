import { Observable } from "rxjs";
import { Page } from "../model/page";

export interface DownloadData<T> {
    load(params: string, optionalValue?:any): Observable<Page<T>>;
}
