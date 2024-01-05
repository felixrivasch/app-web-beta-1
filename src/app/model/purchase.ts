import {Sucursal} from "./sucursal";
import {VoucherType} from "./voucher-type";
import {Company} from "./company";
import {Supplier} from "./supplier";
import {PurchaseDetail} from "./purchase-detail";
import { SaleStation } from "./sale-station";
import { CashRegisterDetail } from "./cash-register-detail";
import { FormaPagoMovimientoCaja, TipoTarjeta } from "../enum/cash-register";
import { PaymentDetail } from "./payment-detail";

export class Purchase {
    id?: number;
    createdAt?: Date;
    company?: Company;
    supplier?: Supplier;
    sucursal?: Sucursal;
    purchaseDetails?: PurchaseDetail[];
    purchaseDate?: Date;
    voucherType?: VoucherType;
    voucherNumber?: number;
    saleStation?: SaleStation;
    typePurchaseSale?: string;
    total?: number;
    cashRegisterDetail?: CashRegisterDetail;
    paymentDetail?: PaymentDetail;
    canceled?: boolean;
    serie?: string;
    observation?: string;
    urlVoucher?: string;
    paymentStatus?: string;
}
