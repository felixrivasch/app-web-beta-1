import {Company} from "./company";
import {Ubigee} from "./ubigee";

export class Sucursal {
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
    image?: string;

    static initialize() {
        return {
            id: undefined,
            cellphone: undefined,
            phone: undefined,
            address: undefined,
            name: undefined,
            typeVia: undefined,
            nameVia: undefined,
            number: undefined,
            company: {},
            createdAt: undefined,
            active: undefined,
            ubigee: {}, 
        } as Sucursal;
    }
}
