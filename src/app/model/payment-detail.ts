import { MethodPayment, TipoTarjeta } from "../enum/cash-register";
import { FeePayment } from "./FeePayment";
import { PaymentType } from "./payment-type";

    export interface PaymentDetail {
        paymentType?: PaymentType;
        methodPayment?: MethodPayment;
        cardType?: TipoTarjeta;
        name?: string;
        operationNumber?: string;
        amount?: number;
        typePurchaseSale?: 'CONTADO' | 'CREDITO';
        feePayments?: FeePayment[];
    }
