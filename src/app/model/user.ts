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
            id: undefined,
            username: undefined,
            active: undefined,
            accessProfile: {},
            name: undefined,
            lastName: undefined,
            email: undefined,
            person: {},
            sucursals: []
        }
        return user;
    }
}
