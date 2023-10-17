import {Sucursal} from "./sucursal";

export class SaleStation {
    id?: number;
    createdAt?: Date;
    name?: string;
    sucursal?: Sucursal;
    active?: boolean;

    static initialize() {
        return {
            id: undefined,
            createdAt: undefined,
            name: undefined,
            sucursal: {},
            active: undefined
        } as SaleStation;
    }
}
