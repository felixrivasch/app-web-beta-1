export interface Pageable {
    sort: { empty: boolean, sorted: boolean, unsorted: boolean },
    offset: number;
    pageSize: number;
    pageNumber: number;
    unpaged: boolean;
    paged: boolean;
}
