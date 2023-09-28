import { HEADERS } from "../const/sale-station.constant";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { SaleStation } from "./sale-station";

export class SaleStationExcel extends FormatExcel<SaleStation> implements GeneralExcel<SaleStation, SaleStationExcel>{
    id?: number;
    name?: string;
    sucursal?: string;
    active?: string;

    constructor(saleStation: SaleStation) {
        super(saleStation);
        this.id = saleStation.id;
        this.name = saleStation.name;
        this.sucursal = saleStation.sucursal.name;
        this.active = saleStation.active ? 'ACTIVA' : 'INACTIVA';
    }

    toExcel(saleStation: SaleStation): SaleStationExcel {
        return new SaleStationExcel(saleStation);
    }

    toExcelList(SaleStations: SaleStation[]): SaleStationExcel[] {
        return SaleStations.map(saleStation => new SaleStationExcel(saleStation));
    }
    
    static get headersName() {
        return HEADERS.map((header) => header.name);
    }
    static get headersWidth() {
        return HEADERS.map((header) => header.width);
    }

}
