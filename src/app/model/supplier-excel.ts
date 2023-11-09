import { HEADERS } from "../const/supplier.constant";
import { DocumentType } from "./document-type";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { Supplier } from "./supplier";

export class SupplierExcel extends FormatExcel implements GeneralExcel<Supplier, SupplierExcel> {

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
        if(supplier == null) {
            super(null, null);
            return;
        }
        super(supplier.id, supplier.createdAt);
        this.company = supplier.company.name;
        this.name = supplier.person.name;
        this.fatherLastName = supplier.person.fatherLastName;
        this.motherLastName = supplier.person.motherLastName;
        this.email = supplier.email;
        this.cellphone = supplier.cellphone;
        this.address = supplier.person.address;
        this.documentType = supplier.person.documentType.name;
        this.documentNumber = supplier.person.documentNumber;
        this.businessName = supplier.businessName;
        this.ubigee = supplier.person.ubigee.name;
    }

    toExcel(supplier: Supplier): SupplierExcel {
        return new SupplierExcel(supplier)
    }

    toExcelList(suppliers: Supplier[]): SupplierExcel[] {
        return suppliers.map(supplier => this.toExcel(supplier));
    }

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] {
        return this.headerWidths(HEADERS); 
    }
}