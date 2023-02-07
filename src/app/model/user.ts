import {Profile} from "./profile.model";


export class User {
    id?: number;
    username?: string;
    active?: boolean;
    profile?: Profile;
    name?: string;
    lastName?: string;
    email?: string;
}
