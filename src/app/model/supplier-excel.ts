import { HEADERS } from "../const/supplier.constant";
import { DocumentType } from "./document-type";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { Supplier } from "./supplier";

export class SupplierExcel extends FormatExcel<Supplier> implements GeneralExcel<Supplier, SupplierExcel> {
    id?: number;
    createdAt: string;
    name?: string;
    company?: string;
    fatherLastName?: string;
    motherLastName?: string;
    email?: string;
    cellphone?: number;
    address?: string;
    documentType?: DocumentType;
    documentNumber?: string;
    businessName?: string;
    ubigee?: string;

    constructor(supplier?: Supplier) {
        super(supplier);
        if(supplier == null) return;
        this.id = supplier.id;
        this.createdAt = this.getDateFormat(supplier.createdAt);
        this.company = supplier.company.name;
        this.name = supplier.name;
        this.fatherLastName = supplier.fatherLastName;
        this.motherLastName = supplier.motherLastName;
        this.email = supplier.email;
        this.cellphone = supplier.cellphone;
        this.address = supplier.address;
        this.documentType = supplier.documentType.name;
        this.documentNumber = supplier.documentNumber;
        this.businessName = supplier.businessName;
        this.ubigee = supplier.ubigee.name;
    }

    toExcel(supplier: Supplier): SupplierExcel {
        return new SupplierExcel(supplier)
    }

    toExcelList(suppliers: Supplier[]): SupplierExcel[] {
        return suppliers.map(supplier => new SupplierExcel(supplier));
    }

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] {
        return this.headerWidths(HEADERS); 
    }
}