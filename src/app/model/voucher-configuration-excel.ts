import { HEADERS } from "../const/voucher-configuration.constant";
import { FormatExcel } from "./format-excel";
import { GeneralExcel } from "./general-excel";
import { VoucherConfiguration } from "./voucher-configuration";

export class VoucherConfigurationExcel extends FormatExcel<VoucherConfiguration> implements GeneralExcel<VoucherConfiguration, VoucherConfigurationExcel> {

    id?: number;
    serialNumber?: string;
    voucherCorrelative?: number;
    productCorrelative?: number;
    voucherType?: string;
    sucursal?: string;

    constructor(voucherConfiguration: VoucherConfiguration) {
        super(voucherConfiguration);
        this.id = voucherConfiguration.id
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

    static get headersName() {
        return HEADERS.map((header) => header.name);
    }
    static get headersWidth() {
        return HEADERS.map((header) => header.width);
    }

}