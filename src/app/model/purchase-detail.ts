import {Product} from "./product";

export class PurchaseDetail {
    id?: number;
    product?: Product;
    amount?: number;
    price?: number;
    factor?: number;
    discount?: number;
    igv?: boolean;
    igvValue?: number;
}
