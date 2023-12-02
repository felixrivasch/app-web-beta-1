import { Sucursal } from "./sucursal";
import { VoucherType } from "./voucher-type";
import { Company } from "./company";
import { SaleStation } from "./sale-station";
import { CashRegisterDetail } from "./cash-register-detail";
import { FormaPagoMovimientoCaja, TipoTarjeta } from "../enum/cash-register";
import { Customer } from "./customer";
import { SaleDetail } from "./sale-detail";
import { FeePayment } from "./FeePayment";

export class Sale {
    id?: number;
    company?: Company;
    customer?: Customer;
    sucursal?: Sucursal;
    saleDetails?: SaleDetail[];
    saleDate?: Date;
    voucherType?: VoucherType;
    voucherNumber?: number;
    saleStation?: SaleStation;
    typePurchaseSale?: 'CONTADO' | 'CREDITO';
    total?: number;
    cashRegisterDetail?: CashRegisterDetail;
    paymentDetail?: {
        methodPayment: FormaPagoMovimientoCaja,
        cardType: TipoTarjeta,
        feePayments: FeePayment[],
    };
    canceled?: boolean;
    serie?: string;
    observation?: string;
    paymentStatus?: string;
    createdAt?: Date;
    urlVoucher?: string;
}
