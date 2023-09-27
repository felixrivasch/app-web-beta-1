import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { User } from "./user";

export class UserExcel extends FormatExcel<User> implements GeneralExcel<User, UserExcel> {

    id?: number;
    createdAt: string;
    username?: string;
    active?: string;
    perfil?: string;
    documentNumber?: string;
    personName?: string;
    personLastname?: string;

    constructor(user: User) {
        super(user);
        this.id = user.id;
        this.createdAt = this.getDateFormat(user.createdAt);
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

    static get headersName() {
        return HEADERS.map((header) => header.name);
    }
    static get headersWidth() {
        return HEADERS.map((header) => header.width);
    }
}

const HEADERS: {name: string, width: number}[] = [
    { name: 'ID', width: 7 },
    { name: 'Fecha de creación', width: 20 },
    { name: 'Usuario', width: 15 },
    { name: 'Estado', width: 10 },
    { name: 'Perfil', width: 17 },
    { name: 'Número de documento', width: 20 },
    { name: 'Nombres', width: 25 },
    { name: 'Apellidos', width: 30 },
];
