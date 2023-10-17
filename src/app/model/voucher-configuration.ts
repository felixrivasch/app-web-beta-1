import {VoucherType} from "./voucher-type";
import {Sucursal} from "./sucursal";

export class VoucherConfiguration {

    id?: number;
    createdAt?: Date;
    serialNumber?: string;
    voucherCorrelative?: number;
    productCorrelative?: number;
    voucherType?: VoucherType;
    sucursal?: Sucursal;

    static initialize() {
        return {
            id: undefined,
            serialNumber: undefined,
            voucherCorrelative: undefined,
            productCorrelative: undefined,
            voucherType: {},
            sucursal: {},
        } as VoucherConfiguration;
    }
}
