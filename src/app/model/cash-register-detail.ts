import { ConceptoMovimientoCaja, FormaPagoMovimientoCaja, TipoMovimientoCaja, TipoTarjeta } from "../enum/cash-register";
import { PaymentDetail } from "./payment-detail";
import { Purchase } from "./purchase";

export interface CashRegisterDetail {
    movementType?: TipoMovimientoCaja;
    movementConcept?: ConceptoMovimientoCaja;
    amount?: number;
    description?: string;
    paymentDetails?: PaymentDetail[];
    purchase: Purchase;
    createdAt: Date;
    stateMovement: 'ACTIVO' | 'ANULADO';
}
