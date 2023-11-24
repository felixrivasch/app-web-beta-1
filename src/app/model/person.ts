import {Ubigee} from "./ubigee";

export class Person {
    id?: number;
    name?: string;
    fatherLastName?: string;
    motherLastName?: string;
    birthDate?: string;
    documentNumber?: string;
    documentType?: any;
    address?: string;
    urlPhoto?: string;
    ubigee?: Ubigee;
    email?: string;
}
