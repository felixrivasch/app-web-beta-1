export interface ReportSalePurchase {
    sales: SalePurchase[]
    purchases: SalePurchase[],
}

interface SalePurchase {
    month: string,
    amount: number,
    day: string,
}