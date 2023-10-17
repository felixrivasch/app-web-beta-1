import {Company} from "./company";

export class Category {
    id?: number;
    name?: string;
    code?: string;
    createdAt?: Date;

    static initialize() {
        return {
            id: undefined,
            name: undefined,
            code: undefined,
            createdAt: undefined,
        } as Category;
    }
}
