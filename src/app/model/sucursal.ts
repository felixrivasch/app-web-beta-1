import {Company} from "./company";
import {Ubigee} from "./ubigee";

export class Sucursal {
    id?: number;
    cellphone?: number;
    phone?: string;
    address?: string;
    name?: string;
    company?: Company;
    active?: boolean;
    ubigee?: Ubigee;
}
