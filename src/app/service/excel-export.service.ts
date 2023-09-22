import { Injectable } from '@angular/core';
import { Observable, concat } from 'rxjs';
import { ProcessMessage } from '../model/process-message';
import { delay, tap, toArray } from 'rxjs/operators';
import { getLoadPercentaje } from '../components/utilities/shared/function';
import { MessageService } from 'primeng/api';
import { Page } from '../model/page';
import { dateTimeFormatCurrent } from '../components/utilities/shared/dateUtil';
import { DownloadData } from '../model/download-data';
import { GeneralExcel } from '../model/general-excel';
import { HttpErrorResponse } from '@angular/common/http';
import { LoaderRequestService } from './loader-request.service';

@Injectable({
    providedIn: 'root'
})
export class ExcelExportService {

    messageProcess: ProcessMessage = new ProcessMessage();

    constructor(private readonly messageService: MessageService,
                private readonly loaderService: LoaderRequestService) { }

    loadData<T, E>({ service,
        generalExcel,
        filterParams,
        rowsPerPage,
        filename,
        headers,
        headersWidth,
        optionalValue
    }: LoadDataRequest<T, E>) {

        let pageParams: string[] = [];
        let fullParams: string[] = [];
        let fullParamsString: string = '';
        let arrayLoadResponse$: Observable<Page<T>>[] = [];

        pageParams.push(`pageNumber=${0}`);
        pageParams.push(`perPage=${rowsPerPage}`);
        pageParams.push(`sortOrder=${1}`);

        fullParams = pageParams.concat(filterParams);
        fullParamsString = fullParams.join("&");
        this.messageProcess.activeModal(true);
        this.messageProcess.activeDataDownload();

        service.load(fullParamsString, optionalValue).subscribe({
            next: (loadResponse) => {
                let dataResponse = loadResponse.content;
                const numberLoadPagesAlready = 1;
                let percent = getLoadPercentaje(numberLoadPagesAlready, loadResponse.totalPages);
                this.messageProcess.setLoadPercentaje(percent);
                if (loadResponse.totalPages >= 2) {
                    let fullParamsStringCurrent = fullParamsString;
                    let numberLoadPages = 1;
                    for (let page = 1; page < loadResponse.totalPages; page++) {
                        fullParamsStringCurrent = fullParamsStringCurrent.replace(`pageNumber=${page - 1}`, `pageNumber=${page}`);
                        arrayLoadResponse$.push(service.load(fullParamsStringCurrent, optionalValue));
                    }
                    concat(...arrayLoadResponse$.map(
                        loadResponse$ => loadResponse$.pipe(
                            tap(loadResponse => {
                                console.log('loadResponse: ', loadResponse);
                                percent = getLoadPercentaje(numberLoadPages + numberLoadPagesAlready, loadResponse.totalPages);
                                this.messageProcess.setLoadPercentaje(percent);
                                numberLoadPages++;
                            })
                        )
                    ))
                        .pipe(toArray()).subscribe({
                            next: (loadResponseList) => {
                                loadResponseList.forEach(loadResponse => {
                                    dataResponse = dataResponse.concat(loadResponse.content);
                                });
                                this.messageProcess.activeExcelGenerate();
                                this.exportExcel(generalExcel.toExcelList(dataResponse), filename, headers, headersWidth);
                            },
                            error: (error: HttpErrorResponse) => {
                                this.messageProcess.reset();
                                this.showMessage('error', 'Error al descargar datos', 'Ocurrió un problema al descargar la información');
                            }
                        });
                } else {
                    this.messageProcess.setLoadPercentaje(100);
                    this.messageProcess.activeExcelGenerate();
                    this.exportExcel(generalExcel.toExcelList(dataResponse), filename, headers, headersWidth);
                }
            },
            error: (error: HttpErrorResponse) => {
                this.messageProcess.reset();
                this.showMessage('error', 'Error al descargar datos', 'Ocurrió un problema al descargar la información');
            }
        })
    }

    exportExcel<E>(dataExcel: E[], filename: string, headers: string[][], headersWidth: { wch: number }[]) {
        this.messageProcess.activeModal(true);
        this.messageProcess.activeExcelGenerate();
        const excelRequest: BuildExcelRequest<E> = {
            dataExcel: dataExcel,
            filename: filename,
            headers: headers,
            headersWidth: headersWidth
        };

        this.buildExcel(excelRequest)
            .then(fileContent => {
                this.messageProcess.activeExcelDownload();
                this.downloadExcel(fileContent, filename)
                    .then(resolve => {
                        this.messageProcess.okExcelDownload(true);
                        setTimeout(() => {
                            this.messageProcess.reset();
                        }, 200);
                    })
                    .catch(error => {
                        this.messageProcess.reset();
                        this.showMessage('error', 'Error al descargar excel', error);
                    })
            })
            .catch(error => {
                this.messageProcess.reset();
                this.showMessage('error', 'Error al construir excel', error);
            })
    }

    showMessage(type: 'warn' | 'error' | 'success', title: string, message: string) {
        this.messageService.add({ key: 'excelExportTst', severity: type, summary: title, detail: message });
    }

    buildExcel<E>(buildExcelRequest: BuildExcelRequest<E>): Promise<any> {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    let isSkipHeader: boolean = false;
                    let start: string = 'B2';

                    const XLSX = require('xlsx');
                    const workbook = XLSX.utils.book_new();
                    if (buildExcelRequest.headers?.length > 0) {
                        isSkipHeader = true;
                        start = 'B3'
                    }
                    const worksheet = XLSX.utils.json_to_sheet(buildExcelRequest.dataExcel, { origin: start, skipHeader: isSkipHeader });
                    worksheet['!cols'] = [{ wch: 4 }].concat(buildExcelRequest.headersWidth);
                    if (buildExcelRequest.headers?.length > 0) {
                        XLSX.utils.sheet_add_aoa(worksheet, buildExcelRequest.headers, { origin: 'B2' });
                    }
                    XLSX.utils.book_append_sheet(workbook, worksheet, buildExcelRequest.filename);
                    const fileContent = XLSX.write(workbook, { bookType: 'xlsx', type: 'buffer' });
                    resolve(fileContent);
                } catch (error) {
                    reject("Ocurrió un problema al construir el excel");
                }
            }, 200);
        });
    }

    downloadExcel(buffer: any, fileName: string): Promise<any> {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    const FileSaver = require('file-saver');
                    let EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
                    let EXCEL_EXTENSION = '.xlsx';
                    const data: Blob = new Blob([buffer], {
                        type: EXCEL_TYPE
                    });
                    const fullFileName = `${fileName}_${dateTimeFormatCurrent()}${EXCEL_EXTENSION}`;
                    FileSaver.saveAs(data, fullFileName);
                    resolve('Excel has been download succesfull');
                } catch (error) {
                    reject('Ocurrió un problema al descargar el excel');
                }
            }, 200);
        });
    }

}

export interface BuildExcelRequest<T> {
    dataExcel: T[],
    filename: string,
    headers: string[][],
    headersWidth: { wch: number }[]
}

export interface LoadDataRequest<T, E> {
    service: DownloadData<T>,
    generalExcel: GeneralExcel<T, E>,
    filterParams: string[],
    rowsPerPage: number,
    filename: string,
    headers: string[][],
    headersWidth: { wch: number }[],
    optionalValue?: any,
    isNotBlocking: boolean
}
