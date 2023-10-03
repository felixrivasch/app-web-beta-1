import { HEADERS } from "../const/voucher-configuration.constant";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { VoucherConfiguration } from "./voucher-configuration";

export class VoucherConfigurationExcel extends FormatExcel implements GeneralExcel<VoucherConfiguration, VoucherConfigurationExcel> {

    serialNumber?: string;
    voucherCorrelative?: number;
    productCorrelative?: number;
    voucherType?: string;
    sucursal?: string;

    constructor(voucherConfiguration?: VoucherConfiguration) {
        if(voucherConfiguration == null) {
            super(null, null);
            return;
        }
        super(voucherConfiguration.id, voucherConfiguration.createdAt);
        this.serialNumber = voucherConfiguration.serialNumber
        this.voucherCorrelative = voucherConfiguration.voucherCorrelative
        this.productCorrelative = voucherConfiguration.productCorrelative
        this.voucherType = voucherConfiguration.voucherType.name;
        this.sucursal = voucherConfiguration.sucursal.name;
    }

    toExcel(voucherConfiguration: VoucherConfiguration): VoucherConfigurationExcel {
        return new VoucherConfigurationExcel(voucherConfiguration);
    }

    toExcelList(voucherConfigurations: VoucherConfiguration[]): VoucherConfigurationExcel[] {
        return voucherConfigurations.map(voucherConfiguration => new VoucherConfigurationExcel(voucherConfiguration));
    }

    get columnNames(): string[] {
        return this.headerNames(HEADERS);
    }

    get columnWidths(): number[] | null {
        return this.headerWidths(HEADERS);
    }
}