import {Permission} from "./permission";


export class Profile {
  id?: number;
  name?: string;
  active?: boolean;
  route?:string;
  permissions?: Permission[];
}
