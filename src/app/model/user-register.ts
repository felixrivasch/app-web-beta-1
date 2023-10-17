import { Company } from "./company";
import { User } from "./user";

export class UserRegister extends User{
    company: Company;

    // static initializeUserRegister() {
    //     let userRegister: UserRegister = {
    //         ...User.initialize(),
    //         company: {}
    //     }
    //     return userRegister
    // }
}
