import { HEADERS } from "../const/sucursal.constant";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { Sucursal } from "./sucursal";

export class SucursalExcel extends FormatExcel<Sucursal> implements GeneralExcel<Sucursal, SucursalExcel> {
    id?: number;
    cellphone?: number;
    phone?: string;
    address?: string;
    name?: string;
    typeVia?: string;
    nameVia?: string;
    number?: string;
    businessName?: string;
    createdAt?: string;
    active?: string;
    ubigee?: string;

    constructor(sucursal?: Sucursal) {
        super(sucursal);
        if(sucursal == null) return;
        this.id = sucursal.id
        this.cellphone = sucursal.cellphone
        this.phone = sucursal.phone
        this.address = sucursal.address
        this.name = sucursal.name
        this.typeVia = sucursal.typeVia
        this.nameVia = sucursal.nameVia
        this.number = sucursal.number
        this.businessName = sucursal.company?.businessName;
        this.createdAt = this.getDateFormat(sucursal.createdAt);
        this.active = sucursal.active ? 'ACTIVO' : 'INACTIVO';
        this.ubigee = sucursal.ubigee.description;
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
