import { PaymentStatus } from "../enum/payment-status";
import { Company } from "./company";
import { PaymentDetail } from "./payment-detail";
import { SaleStation } from "./sale-station";
import { SpentDetail } from "./spent-detail";
import { Sucursal } from "./sucursal";
import { Supplier } from "./supplier";
import { VoucherType } from "./voucher-type";

export interface Spent {
    id?: number;
    createdAt?: Date;
    spentDate?: Date;
    company?: Company;
    supplier?: Supplier;
    sucursal?: Sucursal;
    spentDetails?: SpentDetail[];
    paymentDetail?: PaymentDetail;
    voucherType?: VoucherType;
    serie?: String;
    voucherNumber?: number;
    canceled?: Boolean;
    total?: number;
    typePurchaseSale?: 'CONTADO' | 'CREDITO';
    saleStation?: SaleStation;
    imageUrl?: string;
    paymentStatus?: PaymentStatus;
    observation?: string;
    urlVoucher?: String;
}
