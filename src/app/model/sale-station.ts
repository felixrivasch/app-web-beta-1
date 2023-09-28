import {Sucursal} from "./sucursal";

export class SaleStation {
    id?: number;
    name?: string;
    sucursal?: Sucursal;
    active?: boolean;

    static initialize() {
        return {
            id: undefined,
            name: undefined,
            sucursal: {},
            active: undefined
        } as SaleStation;
    }
}
