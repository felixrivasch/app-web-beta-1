import {Autority} from "./authority";
import {Sucursal} from "./sucursal";


export interface UserSummary {
    id?: number;
    username?: string;
    profile?: string;
    authorities?: Autority[];
    route?: string;
    sucursals?: Sucursal[]
}
