import {Product} from "./product";

export class PurchaseDetail {
    id?: number;
    product?: Product;
    quantity?: number;
    price?: number;
    factor?: number;
    discount?: number;
    igv?: boolean;
    igvValue?: number;
}
