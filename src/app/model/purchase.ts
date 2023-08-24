import {Sucursal} from "./sucursal";
import {VoucherType} from "./voucher-type";
import {Company} from "./company";
import {Supplier} from "./supplier";
import {PurchaseDetail} from "./purchase-detail";
import { SaleStation } from "./sale-station";

export class Purchase {
    id?: number;
    company?: Company;
    supplier?: Supplier;
    sucursal?: Sucursal;
    purchaseDetails?: PurchaseDetail[];
    purchaseDate?: Date;
    voucherType?: VoucherType;
    voucherNumber?: string;
    saleStation?: SaleStation;
    typePurchaseSale?: string;
    total?: number;
}
