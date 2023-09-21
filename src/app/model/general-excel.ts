export interface GeneralExcel<T, E> {

    toExcel(t: T): E;
    toExcelList(tList: T[]): E[];

}
