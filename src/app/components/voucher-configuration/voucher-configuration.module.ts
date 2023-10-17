import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {VoucherConfigurationRoutingModule} from './voucher-configuration-routing.module';
import {VoucherConfigurationComponent} from "./voucher-configuration.component";
import {VoucherConfigurationService} from "../../service/voucher-configuration.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";
import {VoucherTypeService} from "../../service/voucher-type.service";
import {SucursalService} from "../../service/sucursal.service";


@NgModule({
  declarations: [VoucherConfigurationComponent],
  imports: [
    CommonModule,
    VoucherConfigurationRoutingModule,
      PrimeNgModule,
    ComponentsModule
  ],
    providers: [
        VoucherConfigurationService,
        VoucherTypeService,
        SucursalService
    ]
})
export class VoucherConfigurationModule { }
