import { FormaPagoMovimientoCaja, TipoTarjeta } from "../enum/cash-register";
import { FeePayment } from "./FeePayment";
import { PaymentType } from "./payment-type";

    export interface PaymentDetail {
        paymentType?: PaymentType;
        methodPayment?: FormaPagoMovimientoCaja;
        cardType?: TipoTarjeta;
        name?: string;
        operationNumber?: string;
        amount?: number;
        typePurchaseSale?: 'CONTADO' | 'CREDITO';
        feePayments?: FeePayment[];
    }
