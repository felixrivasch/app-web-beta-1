import { HEADERS } from "../const/user.constant";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { User } from "./user";

export class UserExcel extends FormatExcel implements GeneralExcel<User, UserExcel> {

    username?: string;
    active?: string;
    perfil?: string;
    documentNumber?: string;
    personName?: string;
    personLastname?: string;

    constructor(user?: User) {
        if(user == null) {
            super(null, null);
            return;
        }
        super(user.id, user.createdAt);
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

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] {
        return this.headerWidths(HEADERS);
    }
}
