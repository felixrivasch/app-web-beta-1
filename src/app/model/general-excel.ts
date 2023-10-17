export interface GeneralExcel<T, E> {

    toExcel(t: T): E;
    toExcelList(tList: T[]): E[];
    get columnNames(): string[];
    get columnWidths(): number[] | null;

}
