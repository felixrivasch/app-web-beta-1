import {Company} from "./company";
import {Ubigee} from "./ubigee";
import {Person} from "./person";


export class Supplier {
    id?: number;
    createdAt?: Date;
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
    person?: Person;
}
