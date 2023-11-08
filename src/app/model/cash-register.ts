import { Company } from "./company"
import { SaleStation } from "./sale-station"
import { Sucursal } from "./sucursal"
import {CashRegisterDetail} from "./cash-register-detail";

export interface CashRegister {
    id: number,
    company: Company,
    sucursal: Sucursal,
    cashStatement: 'APERTURADA'| 'CERRADA',
    saleStation: SaleStation,
    starDate: Date | string;
    cashRegisterDetails: CashRegisterDetail [];
    initialBalance: number;
    workshift: number;
}
