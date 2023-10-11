export class ProcessMessage {
    dataDownload: boolean;
    excelGenerate: boolean;
    excelDownload: boolean;
    isDataDownloadInProcess: boolean;
    isExcelGenerateInProcess: boolean;
    isExcelDownloadInProcess: boolean;
    isModalActive: boolean;
    loadPercentaje: number;

    constructor() {
        this.reset();
    }

    activeDataDownload() {
        this.isDataDownloadInProcess = true;
        this.isExcelGenerateInProcess = false;
        this.isExcelDownloadInProcess = false;
    }
    activeExcelGenerate() {
        this.isDataDownloadInProcess = false;
        this.isExcelGenerateInProcess = true;
        this.isExcelDownloadInProcess = false;
        this.okDataDownload(true);
    }
    activeExcelDownload() {
        this.isDataDownloadInProcess = false;
        this.isExcelGenerateInProcess = false;
        this.isExcelDownloadInProcess = true;
        this.okExcelGenerate(true);
    }

    okDataDownload(ok: boolean) {
        this.dataDownload = ok;
    }
    okExcelGenerate(ok: boolean) {
        this.excelGenerate = ok;
    }
    okExcelDownload(ok: boolean) {
        this.isExcelDownloadInProcess = false;
        this.excelDownload = ok;
    }

    reset() {
        this.dataDownload = false;
        this.excelGenerate = false;
        this.excelDownload = false;
        this.isDataDownloadInProcess = false;
        this.isExcelGenerateInProcess = false;
        this.isExcelDownloadInProcess = false;
        this.isModalActive = false;
        this.loadPercentaje = 0;
    }

    activeModal(active: boolean) {
        this.isModalActive = active;
    }

    setLoadPercentaje(value: number) {
        this.loadPercentaje = value;
    }
}
