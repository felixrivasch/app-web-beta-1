import { HEADERS } from "../const/product.constant";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { Product } from "./product";

export class ProductExcel extends FormatExcel<Product> implements GeneralExcel<Product, ProductExcel> {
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
    company?: string;
    category?: string;
    brand?: string;
    salePrice?: number;
    productType?: string;
    unitPurchase?: string;
    unitSale?: string;
    igv?: string;
    factor?: number;
    isService?: string;
    salesPrice?: string;
    nameComplete?: string;

    constructor(product?: Product) {
        super(product);
        if(product == null) return;
        this.id = product.id;
        this.createdAt = product.createdAt;
        this.name = product.name;
        this.barcode = product.barcode;
        this.code = product.code;
        this.purchasePrice = product.purchasePrice;
        this.netPurchasePrice = product.netPurchasePrice;
        this.photo = product.photo;
        this.weight = product.weight;
        this.description = product.description;
        this.stock = product.stock;
        this.company = product.company.name;
        this.category = product.category.name;
        this.brand = product.brand.name;
        this.salePrice = product.salePrice;
        this.productType = product.productType;
        this.unitPurchase = product.unitPurchase.description;
        this.unitSale = product.unitSale.description;
        this.igv = product.igv ? 'Incluye IGV' : 'No Incluye IGV';
        this.factor = product.factor;
        this.isService = product.isService ? 'SÍ' : 'NO';
        this.salesPrice = product.salesPrice.map(salePrice => salePrice.salePrice).join();
        this.nameComplete = product.nameComplete;
    }

    toExcel(product: Product): ProductExcel {
        return new ProductExcel(product);
    }

    toExcelList(products: Product[]): ProductExcel[] {
        return products.map(product => new ProductExcel(product));
    }

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] | null {
        return this.headerWidths(HEADERS);
    }
}