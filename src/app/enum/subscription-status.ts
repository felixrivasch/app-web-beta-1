export enum SubscriptionStatus {
    ACTIVA,                 //La suscripción está actualmente en vigencia
    PENDIENTE_PAGO,         //El cliente no ha realizado el pago o el pago está vencido.
    SUSPENDIDA,             //La suscripción se ha suspendido temporalmente debido a falta de pago. El cliente no tiene acceso a los servicios durante este período.
    CANCELADA,              //La suscripción se ha cancelado permanentemente y no se renovará. El cliente ha decidido dar de baja el servicio.
    EN_ESPERA,              //La suscripción se encuentra en un estado de espera, posiblemente debido a la falta de disponibilidad de un servicio o una pausa temporal.
    VENCIDA,                //La suscripción ha alcanzado su fecha de vencimiento. El cliente debe renovarla para continuar utilizando los servicios.
    RENOVADA,               //La suscripción se ha renovado y se ha extendido por un período adicional.
    PRUEBA_GRATIUTA,         //La suscripción está en un estado de prueba gratuita durante un período específico antes de que se inicie el período de pago.
}