import {UserSummary} from "./userSummary";


export class LoginResponse {
    accessToken?: string;
    tokenType?: string;
    user?: UserSummary;
}
