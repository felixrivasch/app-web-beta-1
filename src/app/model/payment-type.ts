import { MethodPayment, TipoMovimientoCaja, TipoTarjeta } from "../enum/cash-register";
import { Company } from "./company";

export interface PaymentType {
    id?: number;
    methodPayment?: MethodPayment;
    cardType?: TipoTarjeta;
    name?: string;
    online?: boolean;
    imageUrl?: string;
    company?: Company;
    movementType?: TipoMovimientoCaja;
    createdAt?: Date;
}