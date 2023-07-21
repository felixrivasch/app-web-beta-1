import { Company } from "./company"
import { SaleStation } from "./sale-station"
import { Sucursal } from "./sucursal"

export interface CashRegister {
    id: number,
    company: Company,
    sucursal: Sucursal,
    cashStatement: string,
    saleStation: SaleStation,
    starDate: Date
}