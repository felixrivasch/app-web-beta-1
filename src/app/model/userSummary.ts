import {Autority} from "./authority";


export class UserSummary {
    id?: number;
    username?: string;
    profile?: string;
    authorities?: Autority[];
    route?: string;
}
