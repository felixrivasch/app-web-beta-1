import { HEADERS } from "../const/category.constant";
import { Category } from "./category";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";

export class CategoryExcel extends FormatExcel<Category> implements GeneralExcel<Category, CategoryExcel> {
    id?: number;
    createdAt?: string;
    name?: string;
    code?: string;

    constructor(category?: Category) {
        super(category)
        if(category == null) return;
        this.id = category.id;
        this.createdAt = this.getDateFormat(category.createdAt);
        this.name = category.name;
        this.code = category.code;
    }

    toExcel(category: Category): CategoryExcel {
        return new CategoryExcel(category);
    }

    toExcelList(categories: Category[]): CategoryExcel[] {
        return categories.map(category => new CategoryExcel(category));
    }

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] | null {
        return this.headerWidths(HEADERS);
    }
}