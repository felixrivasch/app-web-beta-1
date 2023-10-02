import { HEADERS } from "../const/unit-code.constant";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { UnitCode } from "./unit-code";

export class UnitCodeExcel extends FormatExcel<UnitCode> implements GeneralExcel<UnitCode, UnitCodeExcel> {
    id?: number;
    code?: string;
    description?: string;
    nameComplete?: string;

    constructor(unitCode?: UnitCode) {
        super(unitCode);
        if(unitCode == null) return;
        this.id = unitCode.id;
        this.code = unitCode.code;
        this.description = unitCode.description;
        this.nameComplete = unitCode.nameComplete;
    }

    toExcel(unitCode: UnitCode): UnitCodeExcel {
        return new UnitCodeExcel(unitCode);
    }

    toExcelList(unitCodes: UnitCode[]): UnitCodeExcel[] {
        return unitCodes.map(unitCode => new UnitCodeExcel(unitCode));
    }

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] | null {
        return this.headerWidths(HEADERS);
    }
}