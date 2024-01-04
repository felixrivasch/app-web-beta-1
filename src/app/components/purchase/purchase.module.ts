import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {PurchaseRoutingModule} from './purchase-routing.module';
import {PurchaseComponent} from "./purchase.component";

import {PurchaseService} from "../../service/purchase.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";
import {VoucherTypeService} from "../../service/voucher-type.service";
import {ProductService} from "../../service/product.service";
import {SupplierService} from "../../service/supplier.service";
import {SucursalService} from "../../service/sucursal.service";
import {SaleStationService} from "../../service/sale-station.service";
import {ParameterService} from "../../service/parameter.service";
import { FileUploadModule } from 'primeng/fileupload';
import { ShowPurchaseComponent } from './components/show-purchase/show-purchase.component';
import { RegisterPurchaseComponent } from './components/register-purchase/register-purchase.component';


@NgModule({
  declarations: [
    PurchaseComponent,
    ShowPurchaseComponent,
    RegisterPurchaseComponent,
],
  imports: [
    CommonModule,
    PurchaseRoutingModule,
      PrimeNgModule,
      ComponentsModule,
      FileUploadModule,
  ],
    providers: [
        PurchaseService,
        VoucherTypeService,
        ProductService,
        SupplierService,
        SucursalService,
        SaleStationService,
        ParameterService,
    ]
})
export class PurchaseModule { }
