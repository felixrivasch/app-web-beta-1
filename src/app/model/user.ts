import {AccessProfile} from "./access-profile";
import { DocumentType } from "./document-type";
import {Person} from "./person";
import {Sucursal} from "./sucursal";
import { Ubigee } from "./ubigee";

export class User {
    id?: number;
    username?: string;
    createdAt?: Date;
    active?: boolean;
    accessProfile?: AccessProfile;
    sucursals?: Sucursal[];
    email?: string;
    cellphone?: number;
    ubigee?: Ubigee;
    documentType?: DocumentType;
    documentNumber?: number;
    name?: string;
    fatherLastName?: string;
    motherLastName?: string;
    businessName?: string;
    fullName?: string;
    address?: string;
    urlPhoto?: string;

    static initialize() {
        let user: User = {
            id: undefined,
            createdAt: undefined,
            username: undefined,
            active: undefined,
            accessProfile: {},
            sucursals: []
        }
        return user;
    }
}
