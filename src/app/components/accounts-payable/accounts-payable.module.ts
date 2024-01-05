import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AccountsPayableRoutingModule } from './accounts-payable-routing.module';
import { AccountsPayableComponent } from './accounts-payable.component';
import { VoucherTypeService } from 'src/app/service/voucher-type.service';
import { SaleStationService } from 'src/app/service/sale-station.service';
import { ProductService } from 'src/app/service/product.service';
import { ReportService } from 'src/app/service/report.service';
import { PurchaseService } from 'src/app/service/purchase.service';
import { AccountPayableService } from 'src/app/service/account-payable.service';
import { SupplierService } from 'src/app/service/supplier.service';
import { PrimeNgModule } from '../shared/primeng.module';


@NgModule({
  declarations: [
    AccountsPayableComponent
  ],
  imports: [
    CommonModule,
    AccountsPayableRoutingModule,
    PrimeNgModule,
  ],
  providers: [
    VoucherTypeService,
    SaleStationService,
    ProductService,
    ReportService,
    PurchaseService,
    SupplierService,
    AccountPayableService,
  ]
})
export class AccountsPayableModule { }
