import {Pageable} from './pageable';

export interface Page<T> {
    content: T[];
    pageable: Pageable;
    totalPages: number;
    totalElements: number;
    last: true;
    size: number;
    number: number;
    first: true;
    numberOfElements: number;
    payload?: any;
    sort?: any;
}
