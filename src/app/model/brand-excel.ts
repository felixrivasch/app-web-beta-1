import { HEADERS } from "../const/brand.constant";
import { Brand } from "./brand";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";

export class BrandExcel extends FormatExcel implements GeneralExcel<Brand, BrandExcel> {
    name?: string;
    company?: string

    constructor(brand?: Brand) {
        if(brand == null) {
            super(null, null);
            return;
        }
        super(brand.id, brand.createdAt);
        this.name = brand.name;
        this.company = brand.company.name;
    }

    toExcel(brand: Brand): BrandExcel {
        return new BrandExcel(brand);
    }

    toExcelList(brands: Brand[]): BrandExcel[] {
        return brands.map(brand => new BrandExcel(brand));
    }

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] | null {
        return this.headerWidths(HEADERS);
    }
}
