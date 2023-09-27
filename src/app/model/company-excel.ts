import { HEADERS } from "../const/company.constant";
import { Company } from "./company";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";

export class CompanyExcel extends FormatExcel<Company> implements GeneralExcel<Company, CompanyExcel>{
    id?: number;
    name?: string;
    address?: string;
    businessName?: string;
    cellphone?: number;
    email?: string;
    ruc?: string;
    commercialItemName?: string;
    active?: string;
    createdAt?: string;
    ubigee?: string;
    serviceStartDate?: string;
    serviceEndDate?: string;
    trialMode?: string;

    constructor(company: Company) {
        super(company);
        this.id = company.id;
        this.name = company.name;
        this.address = company.address;
        this.businessName = company.businessName;
        this.cellphone = company.cellphone;
        this.email = company.email;
        this.ruc = company.ruc;
        this.commercialItemName = company.commercialItem.name;
        this.active = company.active ? 'ACTIVO' : 'INACTIVO';
        this.createdAt = this.getDateFormat(company.createdAt);
        this.ubigee = company.ubigee.description;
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

    static get headersName() {
        return HEADERS.map((header) => header.name);
    }
    static get headersWidth() {
        return HEADERS.map((header) => header.width);
    }

}
