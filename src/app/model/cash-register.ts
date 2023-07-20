export interface CashRegister {
    id: number,
    company: {
        id: number,
        name: string,
        businessName: string,
        ruc: string,
        active: boolean
    },
    sucursal: {
        id: number,
        cellphone: number,
        address: string,
        name: string
    },
    cashStatement: string,
    saleStation: {
        id: number,
        name: string,
        sucursal: {
            id: number,
            cellphone: number,
            address: string,
            name: string
        },
        createdAt: Date,
        active: boolean
    },
    starDate: Date
}