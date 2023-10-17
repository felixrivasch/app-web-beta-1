import { Data } from "./data";

export class FormatExcel {

    id: number;
    createdAt: string;

    constructor(id: number, createdAt: Date) {
        this.id = id;
        this.createdAt = this.getDateFormat(createdAt);
    }

    getDescErrCode(errCode: number | string) {
        return errCode == 1000  ? 'ERROR'
                                :  errCode == 0 ? 'ENVIADO'
                                                :   errCode == null ? 'PENDIENTE' 
                                                                    : 'ERROR';
    }

    getDateFormat(date: Date) {
        const dateD = new Date(date);
        const year = dateD.getFullYear();
        const month = dateD.getMonth();
        const monthFormat = month < 10 ? `0${month + 1}` : month + 1;
        const day = dateD.getDate();
        const dayFormat = day < 10 ? `0${day}` : day;
        const hours = dateD.getHours();
        const hoursFormat = hours < 10 ? `0${hours}` : hours;
        const min = dateD.getMinutes();
        const minFormat = min < 10 ? `0${min}` : min;
        const sec = dateD.getSeconds();
        const secFormat = sec < 10 ? `0${sec}` : sec;
        const dateFormat = `${dayFormat}-${monthFormat}-${year}`;
        const timeFormat = `${hoursFormat}:${minFormat}:${secFormat}`;
        return `${dateFormat} ${timeFormat}`;
    }

    headerNames(headers: header[]): string[] {
        return headers.map(header => header.name);
    }

    headerWidths(headers: header[]): number[] {
        return headers.map(header => header.width);
    }
}

export interface header {
    name: string;
    width?: number;
}
