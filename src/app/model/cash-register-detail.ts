import { ConceptoMovimientoCaja, MethodPayment, TipoMovimientoCaja } from "../enum/cash-register";
import { PaymentDetail } from "./payment-detail";
import { Purchase } from "./purchase";
import { Sale } from "./sale";
import { Spent } from "./spent";

export interface CashRegisterDetail {
    movementType?: TipoMovimientoCaja;
    movementConcept?: ConceptoMovimientoCaja;
    amount?: number;
    description?: string;
    purchase: Purchase;
    createdAt: Date;
    stateMovement: 'ACTIVO' | 'ANULADO';
    sale?: Sale;
    spent?: Spent;
    methodPayment?: MethodPayment;
    paymentType?: 'CONTADO' | 'CREDITO';
}
