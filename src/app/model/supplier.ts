import {Company} from "./company";
import {Ubigee} from "./ubigee";


export class Supplier {
    id?: number;
    company?: Company;
    name?: string;
    fatherLastName?: string;
    motherLastName?: string;
    email?: string;
    cellphone?: number;
    address?: string;
    documentType?: any;
    documentNumber?: string;
    businessName?: string;
    ubigee?: Ubigee;
}
