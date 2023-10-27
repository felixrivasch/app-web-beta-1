import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {InventoryAdjusmentRoutingModule} from './inventory-adjusment-routing.module';

import {InventoryAdjusmentComponent} from "./inventory-adjusment.component";
import {InventoryAdjusmentService} from "../../service/inventory-adjusment.service";
import {PrimeNgModule} from "../shared/primeng.module";
import { ProductService } from 'src/app/service/product.service';


@NgModule({
  declarations: [InventoryAdjusmentComponent],
  imports: [
    CommonModule,
    InventoryAdjusmentRoutingModule,
      PrimeNgModule
  ],
    providers: [
        InventoryAdjusmentService,
        ProductService,
    ]
})
export class InventoryAdjusmentModule { }
