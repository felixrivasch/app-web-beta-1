import { HEADERS } from "../const/unit-code.constant";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { UnitCode } from "./unit-code";

export class UnitCodeExcel extends FormatExcel implements GeneralExcel<UnitCode, UnitCodeExcel> {

    code?: string;
    description?: string;
    nameComplete?: string;

    constructor(unitCode?: UnitCode) {
        if(unitCode == null) {
            super(null, null);
            return;
        }
        super(unitCode.id, unitCode.createdAt);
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