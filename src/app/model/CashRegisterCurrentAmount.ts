import { CashRegister } from "./cash-register";

export interface CashRegisterCurrentAmount {
    id?: number;
    cashRegister?: CashRegister;
    amount?: number;
    closeDate?: Date;
    closeCondition?: 'ACTIVO' | 'INACTIVO';
}