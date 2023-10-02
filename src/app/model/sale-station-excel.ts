import { HEADERS } from "../const/sale-station.constant";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { SaleStation } from "./sale-station";

export class SaleStationExcel extends FormatExcel<SaleStation> implements GeneralExcel<SaleStation, SaleStationExcel>{
    id?: number;
    name?: string;
    sucursal?: string;
    active?: string;

    constructor(saleStation?: SaleStation) {
        super(saleStation);
        if(saleStation == null) return;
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

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] | null {
        return this.headerWidths(HEADERS);
    }
}
