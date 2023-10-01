import { Company } from "./company";

export class Brand {
    id?: number;
    createdAt?: Date;
    name?: string;
    company?: Company

    static initialize() {
        return {
            id: undefined,
            createdAt: undefined,
            name: undefined,
            company: {}
        } as Brand;
    }
}
