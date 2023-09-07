import { ConceptoMovimientoCaja, FormaPagoMovimientoCaja, TipoMovimientoCaja, TipoTarjeta } from "../enum/cash-register";
import { PaymentDetail } from "./payment-detail";

export interface CashRegisterDetail {
    movementType?: TipoMovimientoCaja;
    movementConcept?: ConceptoMovimientoCaja;
    amount?: number;
    description?: string;
    paymentDetails?: PaymentDetail[];
}
