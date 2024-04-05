import { PaymentStatus } from "../enum/payment-status";

export interface FeePayment {
    id: number;
    name: string;
    amount: number;
    paymentFeeDate: Date;
    createdAt: Date;
    paymentStatus: PaymentStatus;
    datePaymentReceived: Date;
}
