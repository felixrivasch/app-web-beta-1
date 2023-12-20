import { HEADERS } from "../const/sale.constant";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { Sale } from "./sale";

export class SaleExcel extends FormatExcel implements GeneralExcel<Sale, SaleExcel> {

    customer: string;
    saleStation: string;
    typePurchaseSale: string;
    voucherType: string;
    serie: string;
    voucherNumber: number;
    methodPayment: string;
    canceled: string;
    total: number;
    paymentStatus: string;
    urlVoucher: string;

    constructor(sale?: Sale) {
        if (sale == null) {
            super(null, null);
            return;
        }
        super(sale.id, sale.createdAt);
        this.customer = sale.customer?.name;
        this.saleStation = sale.saleStation?.name;
        this.typePurchaseSale = sale.typePurchaseSale;
        this.voucherType = sale.voucherType?.name;
        this.serie = sale.serie;
        this.voucherNumber = sale.voucherNumber;
        this.methodPayment = sale.paymentDetail?.methodPayment;
        this.canceled = sale.canceled ? 'CANCELADA' : 'ACTIVA';
        this.total = sale.total;
        this.paymentStatus = sale.paymentStatus;
        this.urlVoucher = sale.urlVoucher;
    }

    toExcel(sale: Sale): SaleExcel {
        return new SaleExcel(sale);
    }

    toExcelList(sales: Sale[]): SaleExcel[] {
        return sales.map(sale => this.toExcel(sale));
    }

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] {
        return this.headerWidths(HEADERS);
    }
}
