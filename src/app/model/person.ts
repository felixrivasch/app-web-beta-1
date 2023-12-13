import {Ubigee} from "./ubigee";

export class Person {
    id?: number;
    name?: string;
    fatherLastName?: string;
    motherLastName?: string;
    businessName?: string;
    birthDate?: Date;
    documentNumber?: string;
    documentType?: any;
    address?: string;
    urlPhoto?: string;
    ubigee?: Ubigee;
    email?: string;
}
