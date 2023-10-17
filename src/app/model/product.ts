import {Company} from "./company";
import {UnitCode} from "./unit-code";
import {Category} from "./category";
import {ProductPrice} from "./product-price";
import { Brand } from "./brand";

export class Product {
    id?: number;
    createdAt?: Date;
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
    brand?: Brand;
    salePrice?: number;
    productType?: string;
    unitPurchase?: UnitCode;
    unitSale?: UnitCode;
    igv?: boolean;
    factor?: number;
    isService?: boolean;
    salesPrice?: ProductPrice [];
    nameComplete?: string;

    static initialize() {
        return {
            id: undefined,
            createdAt: undefined,
            name: undefined,
            barcode: undefined,
            code: undefined,
            purchasePrice: undefined,
            netPurchasePrice: undefined,
            photo: undefined,
            weight: undefined,
            description: undefined,
            stock: undefined,
            company: {},
            category: {},
            brand: {},
            salePrice: undefined,
            productType: undefined,
            unitPurchase: {},
            unitSale: {},
            igv: undefined,
            factor: undefined,
            isService: undefined,
            salesPrice: [],
            nameComplete: undefined,
        } as Product;
    }
}
