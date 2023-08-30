import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InventoryAdjusmentRoutingModule } from './inventory-adjusment-routing.module';
import {SharedModule} from "../utilities/shared/shared.module";
import {InventoryAdjusmentComponent} from "./inventory-adjusment.component";


@NgModule({
  declarations: [InventoryAdjusmentComponent],
  imports: [
    CommonModule,
    InventoryAdjusmentRoutingModule,
      SharedModule
  ]
})
export class InventoryAdjusmentModule { }
