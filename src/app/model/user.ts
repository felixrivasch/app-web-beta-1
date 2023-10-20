import {AccessProfile} from "./access-profile";
import {Person} from "./person";
import {Sucursal} from "./sucursal";

export class User {
    id?: number;
    username?: string;
    createdAt?: Date;
    active?: boolean;
    accessProfile?: AccessProfile;
    person?: Person ={};
    sucursals?: Sucursal[];
    email?: string;
    cellphone?: number;

    static initialize() {
        let user: User = {
            id: undefined,
            createdAt: undefined,
            username: undefined,
            active: undefined,
            accessProfile: {},
            person: {},
            sucursals: []
        }
        return user;
    }
}
