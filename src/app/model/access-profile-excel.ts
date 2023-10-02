import { HEADERS } from "../const/access-profile.constant";
import { AccessProfile } from "./access-profile";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";

export class AccessProfileExcel extends FormatExcel<AccessProfile> implements GeneralExcel<AccessProfile, AccessProfileExcel> {
    id?: number;
    name?: string;
    active?: boolean;
    permissions?: string;
    company?: string;
    route?: string;

    constructor(accessProfile?: AccessProfile) {
        super(accessProfile);
        if(accessProfile == null) return;
        this.id = accessProfile.id;
        this.name = accessProfile.name;
        this.active = accessProfile.active;
        this.permissions = accessProfile.permissions.map(permission => permission.code).join();
        this.company = accessProfile.company.name;
        this.route = accessProfile.route;
    }

    toExcel(accessProfile: AccessProfile): AccessProfileExcel {
        return new AccessProfileExcel(accessProfile);
    }

    toExcelList(accessProfiles: AccessProfile[]): AccessProfileExcel[] {
        return accessProfiles.map(accessProfile => new AccessProfileExcel(accessProfile));
    }
    
    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] | null {
        return this.headerWidths(HEADERS);
    }
}
