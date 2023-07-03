import {Sucursal} from "./sucursal";
import {VoucherType} from "./voucher-type";
import {Company} from "./company";
import {Supplier} from "./supplier";
import {PurchaseDetail} from "./purchase-detail";

export class Purchase {
    id?: number;
    company?: Company;
    supplier?: Supplier;
    sucursal?: Sucursal;
    purchaseDetails?: PurchaseDetail[];
    purchaseDate?: Date;
    voucherType?: VoucherType;
    voucherNumber?: string;
}
