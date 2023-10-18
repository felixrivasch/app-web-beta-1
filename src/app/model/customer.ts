import {Company} from "./company";
import { DocumentType } from "./document-type";
import {Ubigee} from "./ubigee";
import {Person} from "./person";

export class Customer {
    id?: number;
    createdAt?: Date;
    company?: Company;
    name?: string;
    fatherLastName?: string;
    motherLastName?: string;
    email?: string;
    cellphone?: number;
    address?: string;
    documentType?: DocumentType;
    documentNumber?: string;
    ubigee?: Ubigee;
    person?: Person;
}
