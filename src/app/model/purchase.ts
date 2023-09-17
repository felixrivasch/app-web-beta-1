import {Sucursal} from "./sucursal";
import {VoucherType} from "./voucher-type";
import {Company} from "./company";
import {Supplier} from "./supplier";
import {PurchaseDetail} from "./purchase-detail";
import { SaleStation } from "./sale-station";
import { CashRegisterDetail } from "./cash-register-detail";
import { FormaPagoMovimientoCaja, TipoTarjeta } from "../enum/cash-register";

export class Purchase {
    id?: number;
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
    paymentDetail?: {methodPayment: FormaPagoMovimientoCaja, cardType: TipoTarjeta};
    canceled?: boolean;
    serie?: string;
    observation?: string;
}
