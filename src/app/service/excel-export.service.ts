import { Injectable } from '@angular/core';
import { Observable, concat } from 'rxjs';
import { ProcessMessage } from '../model/process-message';
import { tap, toArray } from 'rxjs/operators';
import { getLoadPercentaje } from '../components/utilities/shared/function';
import { MessageService } from 'primeng/api';
import { Page } from '../model/page';
import { dateTimeFormatCurrent } from '../components/utilities/shared/dateUtil';
import { DownloadData } from '../model/download-data';
import { GeneralExcel } from '../model/general-excel';
import { HttpErrorResponse } from '@angular/common/http';
import { Workbook, Cell, Worksheet } from "exceljs";

@Injectable({
    providedIn: 'root'
})
export class ExcelExportService<T, E> {

    messageProcess: ProcessMessage = new ProcessMessage();
    private readonly APPLICATION_NAME = 'Business';
    private readonly CREATOR = 'Business Team';
    private readonly LAST_MODIFIED_BY = 'Business Team';
    private readonly CREATED = new Date();
    private readonly MODIFIED = new Date();
    private readonly LAST_PRINTED = new Date();

    private tableColor: string = 'D9D9D9';
    private headerHeight: number = 18;
    private rowHeight: number = null;
    private horizontalRowAlign: 'right'|'center'|'left'|'justify'|'distributed'|'fill'|'centerContinuous' = 'center';
    private verticalRowAlign: 'top'|'middle'|'bottom'|'justify'|'distributed' = 'middle';
    private headerColor: string = '0000FD';
    private tabColor: string = 'tabColor';

    private generalExcel: GeneralExcel<T, E>;
    private filename: string;
    private headerColumns: string[];
    private columnsWidth: number[];

    constructor(private readonly messageService: MessageService) { }

    exportExcel({
        service,
        generalExcel,
        filterParams,
        rowsPerPage,
        filename,
        headerColumns,
        columnsWidth,
        headerHeight,
        rowHeight,
        tableColor,
        headerColor,
        verticalRowAlign,
        horizontalRowAlign,
        optionalValue
    }: LoadDataRequest<T, E>) {
        this.messageProcess.activeModal(true);
        this.messageProcess.activeDataDownload();

        this.tableColor = tableColor ? tableColor : this.tableColor;
        this.headerHeight = headerHeight ? headerHeight : this.headerHeight;
        this.rowHeight = rowHeight ? rowHeight : this.rowHeight;
        this.verticalRowAlign = verticalRowAlign ? verticalRowAlign : this.verticalRowAlign;
        this.horizontalRowAlign = horizontalRowAlign ? horizontalRowAlign : this.horizontalRowAlign;
        this.headerColor = headerColor ? headerColor : this.headerColor;

        this.generalExcel = generalExcel;
        this.filename = filename;
        this.headerColumns = headerColumns;
        this.columnsWidth = columnsWidth;
        
        this.loadData(service, filterParams, rowsPerPage)
        .then(dataResponse => {
            this.messageProcess.activeExcelGenerate();
            this.buildExcel(dataResponse)
            .then(fileContent => {
                this.messageProcess.activeExcelDownload();
                this.downloadExcel(fileContent)
                .then(resolve => {
                    this.messageProcess.okExcelDownload(true);
                    this.messageProcess.reset();
                })
                .catch(error => {
                    this.messageProcess.reset();
                    this.showMessage('error', 'Error al descargar excel', error);
                })
            })
            .catch(error => {
                this.messageProcess.reset();
                this.showMessage('error', 'Error al construir excel', error);
            });
        })
        .catch(error => {
            this.messageProcess.reset();
            this.showMessage('error', 'Error al descargar datos', error);
        });
    }

    loadData(
        service: DownloadData<T>,
        filterParams: string[],
        rowsPerPage: number,
        optionalValue?: any): Promise<T[]> {
        return new Promise((resolve, reject) => {

            let pageParams: string[] = [];
            let fullParams: string[] = [];
            let fullParamsString: string = '';
            let arrayLoadResponse$: Observable<Page<T>>[] = [];

            pageParams.push(`pageNumber=${0}`);
            pageParams.push(`perPage=${rowsPerPage}`);
            pageParams.push(`sortOrder=${1}`);

            fullParams = pageParams.concat(filterParams);
            fullParamsString = fullParams.join("&");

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
                                    resolve(dataResponse);
                                },
                                error: (error: HttpErrorResponse) => {
                                    this.messageProcess.reset();
                                    reject(`Ocurrió un problema al descargar la información: ${error}`);
                                }
                            });
                    } else {
                        this.messageProcess.setLoadPercentaje(100);
                        resolve(dataResponse);
                    }
                },
                error: (error: HttpErrorResponse) => {
                    this.messageProcess.reset();
                    reject(`Ocurrió un problema al descargar la información: ${error}`);
                }
            });
        });
    }

    buildExcel(dataResponse: T[]): Promise<any> {
        const dataExcel = this.generalExcel.toExcelList(dataResponse);
        const colorText = false;
        return new Promise((resolve, reject) => {
            try {
                const workbook = new Workbook();
                workbook.creator = this.CREATOR;
                workbook.lastModifiedBy = this.LAST_MODIFIED_BY;
                workbook.created = this.CREATED;
                workbook.modified = this.MODIFIED;
                workbook.lastPrinted = this.LAST_PRINTED;

                const worksheet = workbook.addWorksheet(this.filename, {
                    properties: {
                        tabColor: { argb: this.tabColor }
                    },
                    views: [
                        { showGridLines: false }
                    ]
                });
                worksheet.addRow([]).height = 20;

                const headerRow = worksheet.addRow(['', ...this.headerColumns]);
                headerRow.alignment = {
                    horizontal: this.horizontalRowAlign,
                    vertical: this.verticalRowAlign,
                    wrapText: true
                };
                headerRow.height = this.headerHeight;
                headerRow.eachCell((cell: Cell, numberCell: number) => {
                    if (numberCell > 1) {
                        cell.fill = {
                            type: 'pattern',
                            pattern: 'solid',
                            fgColor: {
                                argb: this.tableColor
                            },
                            
                        };
                        cell.font = {
                            name: 'Lucida Sans',
                            family: 4,
                            size: 10,
                            bold: true,
                            color: {
                                argb: this.headerColor
                            }
                        };
                    }
                });

                dataExcel.forEach((data) => {
                    const onlyValues: any[] = Object.values(data);
                    const row = worksheet.addRow(['', ...onlyValues]);
                    row.height = this.rowHeight;
                    row.font = {
                        name: 'Lucida Sans',
                        family: 4,
                        size: 10,
                        color: { argb: '000000' }
                    };
                    row.alignment = {
                        horizontal: this.horizontalRowAlign,
                        vertical: this.verticalRowAlign,
                        wrapText: true
                    }
                    row.eachCell((cell: Cell, numberCell: number) => {
                        if (numberCell > 1) {
                            cell.border = {
                                top:    { style: 'thin', color: { argb: 'D9D9D9' } },
                                left:   { style: 'thin', color: { argb: 'D9D9D9' } },
                                bottom: { style: 'thin', color: { argb: 'D9D9D9' } },
                                right:  { style: 'thin', color: { argb: 'D9D9D9' } },
                            };
                            if (colorText && numberCell === 4) {
                                cell.font = {
                                    name: 'Lucida Sans',
                                    family: 4,
                                    size: 10,
                                    color: { argb: '606469' }
                                };
                            }
                        }
                    })
                });

                let columnsWidth = this.columnsWidth ? this.columnsWidth : this.getLenghtDataValues(dataExcel);
                for (let index = 0; index < this.headerColumns.length + 1; index++) {
                    const column = worksheet.getColumn(index + 1);
                    if (index > 0) {
                        column.width = columnsWidth[index - 1] + 5;
                    } else {
                        column.width = 5;
                    }
                }
                
                resolve(workbook);
            } catch (error) {
                reject(`Ocurrió un problema al construir el excel: ${error}`);
            }
        });
    }

    downloadExcel(workbook: Workbook): Promise<string> {
        return new Promise((resolve, reject) => {
            try {
                workbook.xlsx.writeBuffer()
                .then(buffer => {
                    const FileSaver = require('file-saver');
                    let EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
                    let EXCEL_EXTENSION = '.xlsx';
                    const data: Blob = new Blob([buffer], {
                        type: EXCEL_TYPE
                    });
                    const fullFileName = `${this.filename}_${dateTimeFormatCurrent()}${EXCEL_EXTENSION}`;
                    FileSaver.saveAs(data, fullFileName);
                    resolve('Excel has been download succesfull');
                })
                .catch(error => {
                    reject(`Ocurrió un problema al descargar el excel: ${error}`);
                })
                
            } catch (error) {
                reject(`Ocurrió un problema al descargar el excel: ${error}`);
            }
        });
    }

    getLenghtDataValues(data: E[]) {
        const dataValueLenght: number[] = [];
        if (data.length > 0) {
            Object.keys(data[0]).forEach((key) => {
                const values = data.map((element) => element[key]);
                const valuesLenght: number[] = [];
                for (const value of values) {
                    let valueLength = value ? value.toString().length : 24;
                    valuesLenght.push(valueLength);
                }
                const maxValueLength = Math.max(...valuesLenght);
                dataValueLenght.push(maxValueLength); 
            });
        }
        return dataValueLenght;
    }

    showMessage(type: 'warn' | 'error' | 'success' | 'info', title: string, message: string) {
        this.messageService.add({ key: 'excelExportTst', severity: type, summary: title, detail: message });
    }
}

export interface LoadDataRequest<T, E> {
    service: DownloadData<T>,
    generalExcel: GeneralExcel<T, E>,
    filterParams: string[],
    rowsPerPage: number,
    filename: string,
    headerColumns: string[],
    columnsWidth?: number[],
    headerHeight?: number,
    rowHeight?: number,
    verticalRowAlign?: 'top' | 'middle' | 'bottom' | 'justify' | 'distributed',
    horizontalRowAlign?: 'right' | 'center' | 'left' | 'justify' | 'distributed' | 'fill' | 'centerContinuous',
    tableColor?: string,
    headerColor?: string,
    optionalValue?: any
}
