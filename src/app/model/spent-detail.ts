import { Product } from "./product";
import { Spent } from "./spent";

export interface SpentDetail {
    id?: number;
    product?: Product;
    spent?: Spent;
    quantity?: number;
    price?: number;
    discount?: number;
    netPrice?: number;
    igv?: boolean;
    factor?: number;
    igvValue?: number;
}
