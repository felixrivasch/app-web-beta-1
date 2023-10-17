import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {CashRegisterRoutingModule} from './cash-register-routing.module';
import {CashRegisterComponent} from './cash-register.component';
import {CashRegisterService} from "../../service/cash-register.service";
import {PrimeNgModule} from "../shared/primeng.module";


@NgModule({
  declarations: [
    CashRegisterComponent,
  ],
  imports: [
    CommonModule,
    CashRegisterRoutingModule,
    PrimeNgModule
  ],
    providers: [
        CashRegisterService,
    ]
})
export class CashRegisterModule { }
