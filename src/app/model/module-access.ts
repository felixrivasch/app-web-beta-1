import {Permission} from "./permission";


export class ModuleAccess {
    id?: number;
    name?: string;
    permissions?: Permission[];
    route?:string;
}
