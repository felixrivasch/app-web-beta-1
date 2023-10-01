import { HEADERS } from "../const/brand.constant";
import { Brand } from "./brand";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";

export class BrandExcel extends FormatExcel<Brand> implements GeneralExcel<Brand, BrandExcel> {
    id?: number;
    createdAt?: string;
    name?: string;
    company?: string

    constructor(brand: Brand) {
        super(brand);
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

    static get headersName() {
        return HEADERS.map((header) => header.name);
    }
    static get headersWidth() {
        return HEADERS.map((header) => header.width);
    }
}
