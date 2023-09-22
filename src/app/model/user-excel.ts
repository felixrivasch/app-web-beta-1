import { AccessProfile } from "./access-profile";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { Person } from "./person";
import { Sucursal } from "./sucursal";
import { User } from "./user";

export class UserExcel extends FormatExcel implements GeneralExcel<User, UserExcel> {

    id?: number;
    username?: string;
    active?: string;
    perfil?: string;
    documentNumber?: string;
    personName?: string;
    personLastname?: string;

    constructor(user?: User) {
        super(user);
        this.id = user.id;
        this.username = user.username;
        this.active = user.active ? 'ACTIVO' : "INACTIVO";
        this.perfil = user.accessProfile.name;
        this.documentNumber = user.person.documentNumber;
        this.personName = user.person.name;
        this.personLastname = user.person.fatherLastName;
    }

    toExcel(user: User): UserExcel {
        return new UserExcel(user);
    }

    toExcelList(users: User[]): UserExcel[] {
        return users.map(user => new UserExcel(user));
    }

    static initialize() {
        let user: User = {
            id: undefined,
            username: undefined,
            active: undefined,
            accessProfile: {},
            person: {},
            sucursals: []
        }
        return user;
    }
}
