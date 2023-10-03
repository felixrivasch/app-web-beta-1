import { HEADERS } from "../const/company.constant";
import { Company } from "./company";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";

export class CompanyExcel extends FormatExcel implements GeneralExcel<Company, CompanyExcel>{
    name?: string;
    address?: string;
    businessName?: string;
    cellphone?: number;
    email?: string;
    ruc?: string;
    commercialItemName?: string;
    active?: string;
    ubigee?: string;
    serviceStartDate?: string;
    serviceEndDate?: string;
    trialMode?: string;

    constructor(company?: Company) {
        if(company == null) {
            super(null, null);
            return;
        }
        super(company.id, company.createdAt);
        this.name = company.name;
        this.address = company.address;
        this.businessName = company.businessName;
        this.cellphone = company.cellphone;
        this.email = company.email;
        this.ruc = company.ruc;
        this.commercialItemName = company.commercialItem.name;
        this.active = company.active ? 'ACTIVO' : 'INACTIVO';
        this.ubigee = company.ubigee.name;
        this.serviceStartDate = this.getDateFormat(company.serviceStartDate);
        this.serviceEndDate = this.getDateFormat(company.serviceEndDate);
        this.trialMode = company.trialMode ? 'Sí' : 'No';

    }

    toExcel(company: Company): CompanyExcel {
        return new CompanyExcel(company);
    }

    toExcelList(companies: Company[]): CompanyExcel[] {
        return companies.map(company => new CompanyExcel(company));
    }

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] | null {
        return this.headerWidths(HEADERS);
    }
}
