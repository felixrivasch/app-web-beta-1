import {AccessProfile} from "./access-profile";
import {Person} from "./person";
import {Sucursal} from "./sucursal";


export class User {
    id?: number;
    username?: string;
    active?: boolean;
    accessProfile?: AccessProfile;
    name?: string;
    lastName?: string;
    email?: string;
    person?: Person ={};
    sucursals?: Sucursal[]
}
