import {Company} from "./company";
import {Ubigee} from "./ubigee";
import {Person} from "./person";


export class Supplier {
    id?: number;
    createdAt?: Date;
    company?: Company;
    email?: string;
    cellphone?: number;
    address?: string;
    documentType?: any;
    documentNumber?: string;
    businessName?: string;
    ubigee?: Ubigee;
    legalRepresentativeName?: string;
    legalRepresentativeFatherLastName?: string;
    legalRepresentativeMotherLastName?: string;
    name?: string;
    fatherLastName?: string;
    motherLastName?: string;
    fullName?: string;
}
