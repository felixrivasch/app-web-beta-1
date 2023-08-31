export enum ConceptoMovimientoCaja {
    APERTURA_CAJA = 'APERTURA_CAJA',
    VENTAS = 'VENTAS',
    OTROS_INGRESOS = 'OTROS_INGRESOS',
    COMPRAS = 'COMPRAS',
    OTROS_EGRESOS = 'OTROS_EGRESOS'
}



export enum FormaPagoMovimientoCaja {
    EFECTIVO = 'EFECTIVO',
    TARJETA = 'TARJETA',
    YAPE = 'YAPE',
    PLIN = 'PLIN',
    TRANSFERENCIA = 'TRANSFERENCIA',
    CREDITO = 'CREDITO',
}



export enum TipoTarjeta {
    VISA = 'VISA',
    MASTERCARD = 'MASTERCARD',
    AMERICAN_EXPRESS = 'AMERICAN_EXPRESS',
    DINERS = 'DINERS'
}

export enum CashStatement {
    APERTURADA = 'APERTURADA',
    CERRADA = 'CERRADA'
}



export enum CondicionCaja {
    MONTO_IGUAL,
    MONTO_MAYOR,
    MONTO_MENOR
}



export enum TipoMovimientoCaja {
    INGRESO = 'INGRESO',
    EGRESO = 'EGRESO'
}