import {Company} from "./company";
import {UnitCode} from "./unit-code";
import {Category} from "./category";
import {ProductPrice} from "./product-price";

export class Product {
    id?: number;
    name?: string;
    barcode?: string;
    code?: string;
    purchasePrice?: number;
    netPurchasePrice?: number;
    photo?: string;
    weight?: number;
    description?: string;
    stock?: number;
    company?: Company;
    category?: Category;
    salePrice?: number;
    productType?: string;
    unitPurchase?: UnitCode;
    unitSale?: UnitCode;
    igv?: boolean;
    factor?: number;
    isService?: boolean;
    salesPrice?: ProductPrice [];
}
