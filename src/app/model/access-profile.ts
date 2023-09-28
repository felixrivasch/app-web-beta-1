
import {Company} from "./company";
import {Permission} from "./permission";


export class AccessProfile {
  id?: number;
  name?: string;
  active?: boolean;
  permissions?: Permission[];
  company?: Company;
  route?: string;

  static initialize() {
    return {
        id: undefined,
        name: undefined,
        active: undefined,
        permissions: [],
        company: {},
        route: undefined,
    } as AccessProfile;
  }
}
