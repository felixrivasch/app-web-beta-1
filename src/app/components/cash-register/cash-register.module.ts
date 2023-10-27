import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {CashRegisterRoutingModule} from './cash-register-routing.module';
import {CashRegisterComponent} from './cash-register.component';
import {CashRegisterService} from "../../service/cash-register.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {SaleStationService} from "../../service/sale-station.service";
import { ProductService } from 'src/app/service/product.service';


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
        SaleStationService,
        ProductService,
    ]
})
export class CashRegisterModule { }
