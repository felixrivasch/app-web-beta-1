export interface DashboardResponse {
    totalSale: number;
    totalPurchase: number;
    totalCustomer: number;
    totalSupplier: number;
    name: string;
    quantity: number;

    // static init() {
    //     return {
    //         totalSale: undefined,
    //         totalPurchase: undefined,
    //         totalCustomer: undefined,
    //         totalSupplier: undefined,
    //         name: undefined,
    //         quantity: undefined
    //     } as DashboardResponse;
    // }
}
