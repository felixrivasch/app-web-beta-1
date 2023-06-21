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
    sucursals?: Sucursal[];

    static initialize() {
        let user: User = {
            id: null,
            username: null,
            active: null,
            accessProfile: {},
            name: null,
            lastName: null,
            email: null,
            person: {},
            sucursals: []
        }
        return user;
    }
}
