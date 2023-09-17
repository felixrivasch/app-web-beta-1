import { Product } from "./product";

export class SaleDetail {
    id?: number;
    product?: Product;
    quantity?: number;
    price?: number;
    discount?: number;
    igv?: boolean;
    igvValue?: number;
}
