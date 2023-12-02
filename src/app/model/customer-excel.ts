import { HEADERS } from "../const/customer.constant";
import { Customer } from "./customer";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";

export class CustomerExcel extends FormatExcel implements GeneralExcel<Customer, CustomerExcel> {

    company: string;
    name: string;
    fatherLastName: string;
    motherLastName: string;
    email: string;
    cellphone: number;
    address: string;
    documentType: string;
    documentNumber: string;
    ubigee: string;

    constructor(customer?: Customer) {
        if (customer == null) {
            super(null, null);
            return;
        }
        super(customer.id, customer.createdAt);
        this.company = customer.company.name;
        this.name = customer.person.name;
        this.fatherLastName = customer.person.fatherLastName;
        this.motherLastName = customer.person.motherLastName;
        this.email = customer.email;
        this.cellphone = customer.cellphone;
        this.address = customer.address;
        this.documentType = customer.person.documentType.name;
        this.documentNumber = customer.person.documentNumber;
        this.ubigee = customer.person.ubigee.name;
    }

    toExcel(customer: Customer): CustomerExcel {
        return new CustomerExcel(customer);
    }

    toExcelList(customers: Customer[]): CustomerExcel[] {
        return customers.map(customer => this.toExcel(customer));
    }

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] {
        return this.headerWidths(HEADERS);
    }
}
