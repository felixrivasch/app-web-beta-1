import { HEADERS } from "../const/brand.constant";
import { Brand } from "./brand";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";

export class BrandExcel extends FormatExcel<Brand> implements GeneralExcel<Brand, BrandExcel> {
    id?: number;
    createdAt?: string;
    name?: string;
    company?: string

    constructor(brand?: Brand) {
        super(brand);
        if(brand == null) return;
        this.id = brand.id;
        this.createdAt = this.getDateFormat(brand.createdAt);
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
