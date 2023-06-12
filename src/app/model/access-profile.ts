
import {Company} from "./company";
import {Permission} from "./permission";


export class AccessProfile {
  id?: number;
  name?: string;
  active?: boolean;
  permissions?: Permission[];
  company?: Company;
  route?: string;
}
