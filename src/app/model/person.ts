import {Ubigee} from "./ubigee";

export class Person {
    id?: number;
    name?: string;
    fatherLastName?: string;
    motherLastName?: string;
    documentNumber?: string;
    documentType?: any;
    address?: string;
    ubigee?: Ubigee;
}
