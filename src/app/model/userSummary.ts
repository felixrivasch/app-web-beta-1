import {Autority} from "./authority";
import {Sucursal} from "./sucursal";


export class UserSummary {
    id?: number;
    username?: string;
    profile?: string;
    authorities?: Autority[];
    route?: string;
    sucursals?: Sucursal[];
    nameCompany?: string;
    name?: string;
    urlPhoto?: string;
    idCompany?:1
}
