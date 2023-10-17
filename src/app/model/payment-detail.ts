import { FormaPagoMovimientoCaja, TipoTarjeta } from "../enum/cash-register";
import { PaymentType } from "./payment-type";

    export interface PaymentDetail {
        paymentType?: PaymentType;
        methodPayment?: FormaPagoMovimientoCaja;
        cardType?: TipoTarjeta;
        name?: string;
        operationNumber?: string;
        amount?: number;
        typePurchaseSale?: string;
    }
