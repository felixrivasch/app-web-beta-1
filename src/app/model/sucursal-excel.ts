import { HEADERS } from "../const/sucursal.constant";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { Sucursal } from "./sucursal";

export class SucursalExcel extends FormatExcel implements GeneralExcel<Sucursal, SucursalExcel> {

    cellphone?: number;
    phone?: string;
    address?: string;
    name?: string;
    typeVia?: string;
    nameVia?: string;
    number?: string;
    businessName?: string;
    active?: string;
    ubigee?: string;

    constructor(sucursal?: Sucursal) {
        if(sucursal == null) {
            super(null, null);
            return;
        }
        super(sucursal.id, sucursal.createdAt);
        this.cellphone = sucursal.cellphone
        this.phone = sucursal.phone
        this.address = sucursal.address
        this.name = sucursal.name
        this.typeVia = sucursal.typeVia
        this.nameVia = sucursal.nameVia
        this.number = sucursal.number
        this.businessName = sucursal.company?.businessName;
        this.active = sucursal.active ? 'ACTIVO' : 'INACTIVO';
        this.ubigee = sucursal.ubigee.name;
    }

    toExcel(sucursal: Sucursal): SucursalExcel {
        return new SucursalExcel(sucursal);
    }

    toExcelList(sucursals: Sucursal[]): SucursalExcel[] {
        return sucursals.map(sucursal => new SucursalExcel(sucursal));
    }

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] | null {
        return this.headerWidths(HEADERS);
    }
}
