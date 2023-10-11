import {Company} from "./company";
import {Ubigee} from "./ubigee";

export interface Sucursal {
    id?: number;
    cellphone?: number;
    phone?: string;
    address?: string;
    name?: string;
    typeVia?: string;
    nameVia?: string;
    number?: string;
    company?: Company;
    createdAt?: Date;
    active?: boolean;
    ubigee?: Ubigee;
}
