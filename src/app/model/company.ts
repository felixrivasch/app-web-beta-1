import {CommercialItem} from "./commercial-item";
import {Ubigee} from "./ubigee";
import {ModuleAccess} from "./module-access";
import { SubscriptionStatus } from "../enum/subscription-status";

export class Company {
    id?: number;
    name?: string;
    address?: string;
    businessName?: string;
    cellphone?: number;
    phone?: number;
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
    subscriptionStatus?: SubscriptionStatus;

    static initialize() {
        return  {
            id: undefined,
            name: undefined,
            address: undefined,
            businessName: undefined,
            cellphone: undefined,
            email: undefined,
            ruc: undefined,
            urlLogo: undefined,
            commercialItem: {},
            active: undefined,
            createdAt: undefined,
            ubigee: {},
            serviceStartDate: undefined,
            serviceEndDate: undefined,
            trialMode: undefined,
            accessModules: [],
        } as Company;
    }
}
