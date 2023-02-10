import {CommercialItem} from "./commercial-item";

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
    // accessModules?: ModuleAccess[];

}
