import {UserSummary} from "./userSummary";


export interface LoginResponse {
    accessToken?: string;
    tokenType?: string;
    user?: UserSummary;
}
