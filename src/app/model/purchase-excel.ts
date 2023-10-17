import { HEADERS } from "../const/purchase.constant";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { Purchase } from "./purchase";

export class PurchaseExcel extends FormatExcel implements GeneralExcel<Purchase, PurchaseExcel> {

    company: string;
    supplier: string;
    sucursal: string;
    // purchaseDetails: PurchaseDetail[];
    purchaseDetails: any;
    purchaseDate: Date;
    voucherType: string;
    voucherNumber: number;
    saleStation: string;
    total: number;
    // cashRegisterDetail: CashRegisterDetail;
    cashRegisterDetail: any;
    // paymentDetail: {methodPayment: FormaPagoMovimientoCaja, cardType: TipoTarjeta};
    
    typePurchaseSale: string;
    methodPayment: string;
    cardType: string;

    canceled: string;
    serie: string;
    observation: string;

    constructor(purchase?: Purchase) {
        if (purchase == null) {
            super(null, null);
            return;
        }
        super(purchase.id, purchase.purchaseDate);
        this.company = purchase.company.name;
        this.supplier = purchase.supplier.name;
        this.sucursal = purchase.sucursal.name;
        // this.purchaseDetails = purchase.purchaseDetails;
        // this.purchaseDate = purchase.purchaseDate;
        this.voucherType = purchase.voucherType.name;
        this.voucherNumber = purchase.voucherNumber;
        this.saleStation = purchase.saleStation.name;
        // this.typePurchaseSale = purchase.typePurchaseSale;
        // this.cashRegisterDetail = purchase.cashRegisterDetail;
        this.typePurchaseSale = purchase.paymentDetail.typePurchaseSale;
        this.total = purchase.total;
        this.methodPayment = purchase.paymentDetail.methodPayment;
        this.cardType = purchase.paymentDetail.cardType;
        this.canceled = purchase.canceled ? 'Sí' : 'No';
        this.serie = purchase.serie;
        this.observation = purchase.observation;
    }

    toExcel(purchase: Purchase): PurchaseExcel {
        return new PurchaseExcel(purchase);
    }
    toExcelList(purchases: Purchase[]): PurchaseExcel[] {
        return purchases.map(purchase => this.toExcel(purchase));
    }
    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }
    get columnWidths(): number[] {
        return this.headerWidths(HEADERS);
    }

}