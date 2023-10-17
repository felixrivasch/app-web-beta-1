import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {InventoryAdjusmentRoutingModule} from './inventory-adjusment-routing.module';

import {InventoryAdjusmentComponent} from "./inventory-adjusment.component";
import {InventoryAdjusmentService} from "../../service/inventory-adjusment.service";
import {PrimeNgModule} from "../shared/primeng.module";


@NgModule({
  declarations: [InventoryAdjusmentComponent],
  imports: [
    CommonModule,
    InventoryAdjusmentRoutingModule,
      PrimeNgModule
  ],
    providers: [
        InventoryAdjusmentService,
    ]
})
export class InventoryAdjusmentModule { }
