import {CommercialItem} from "./commercial-item";
import {Ubigee} from "./ubigee";
import {ModuleAccess} from "./module-access";

export class Company {
    id?: number;
    name?: string;
    address?: string;
    businessName?: string;
    cellphone?: number;
    phone?: string;
    email?: string;
    ruc?: string;
    urlLogo?: string;
    commercialItem?: CommercialItem;
    active?: boolean;
    createdAt?: Date;
    ubigee?: Ubigee;
    serviceStartDate?: Date;
    serviceEndDate?: Date;
    trialMode?: boolean;
    accessModules?: ModuleAccess[];

}
