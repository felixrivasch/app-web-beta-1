import {AccessProfile} from "./access-profile";


export class User {
    id?: number;
    username?: string;
    active?: boolean;
    accessProfile?: AccessProfile;
    name?: string;
    lastName?: string;
    email?: string;
}
