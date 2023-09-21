import { Observable } from "rxjs";
import { Page } from "./page";

export interface DownloadData<T> {
    load(params: string, optionalValue?:any): Observable<Page<T>>;
}
