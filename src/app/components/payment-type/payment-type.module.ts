import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {PaymentTypeRoutingModule} from './payment-type-routing.module';
import {PaymentTypeComponent} from "./payment-type.component";
import {PrimeNgModule} from "../shared/primeng.module";


@NgModule({
  declarations: [PaymentTypeComponent],
  imports: [
    CommonModule,
    PaymentTypeRoutingModule,
      PrimeNgModule
  ]
})
export class PaymentTypeModule { }
