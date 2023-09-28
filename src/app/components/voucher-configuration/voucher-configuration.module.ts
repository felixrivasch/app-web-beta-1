import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VoucherConfigurationRoutingModule } from './voucher-configuration-routing.module';
import {VoucherConfigurationComponent} from "./voucher-configuration.component";
import {SharedModule} from "../utilities/shared/shared.module";
import { ComponentsModule } from '../shared/components/components.module';


@NgModule({
  declarations: [VoucherConfigurationComponent],
  imports: [
    CommonModule,
    VoucherConfigurationRoutingModule,
    SharedModule,
    ComponentsModule
  ]
})
export class VoucherConfigurationModule { }
