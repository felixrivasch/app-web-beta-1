import {Ubigee} from "./ubigee";

export class Person {
    id?: number;
    name?: string;
    fatherLastName?: string;
    motherLastName?: string;
    email?: string;
    cellphone?: number;
    documentNumber?: string;
    documentType?: any;
    address?: string;
    ubigee?: Ubigee;
}
