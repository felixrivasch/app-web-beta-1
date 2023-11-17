import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {AccountsReceivableRoutingModule} from './accounts-receivable-routing.module';
import {AccountsReceivableComponent} from './accounts-receivable.component';
import {PrimeNgModule} from "../shared/primeng.module";
import {VoucherTypeService} from "../../service/voucher-type.service";
import {ProductService} from "../../service/product.service";
import {SaleStationService} from "../../service/sale-station.service";
import {ReportService} from "../../service/report.service";
import {SaleService} from "../../service/sale.service";
import {CustomerService} from "../../service/customer.service";
import { AccountReceivableService } from 'src/app/service/account-receivable.service';


@NgModule({
  declarations: [
    AccountsReceivableComponent
  ],
  imports: [
    CommonModule,
    AccountsReceivableRoutingModule,
      PrimeNgModule
  ], providers: [
        VoucherTypeService,
        SaleStationService,
        ProductService,
        ReportService,
        SaleService,
        CustomerService,
        AccountReceivableService,
    ]
})
export class AccountsReceivableModule { }
