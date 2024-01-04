import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {SpentRoutingModule} from './spent-routing.module';
import {SpentComponent} from "./spent.component";

import {ShowSpentComponent} from './components/show-spent/show-spent.component';
import {RegisterSpentComponent} from './components/register-spent/register-spent.component';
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
import { SpentService } from 'src/app/service/spent.service';
import { ResourceComponent } from './components/resource/resource.component';
import { CategoryService } from 'src/app/service/category.service';
import { BrandService } from 'src/app/service/brand.service';
import { UnitCodeService } from 'src/app/service/unit-code.service';


@NgModule({
  declarations: [
    SpentComponent,
    RegisterSpentComponent,
    ShowSpentComponent,
    ResourceComponent,
],
  imports: [
    CommonModule,
    SpentRoutingModule,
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
        SpentService,
        CategoryService,
        BrandService,
        UnitCodeService,
        
    ]
})
export class SpentModule { }
