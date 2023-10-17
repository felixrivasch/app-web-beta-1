import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {InventoryTransferRoutingModule} from './inventory-transfer-routing.module';
import {InventoryTransferComponent} from "./inventory-transfer.component";
import {PrimeNgModule} from "../shared/primeng.module";


@NgModule({
  declarations: [InventoryTransferComponent],
  imports: [
    CommonModule,
    InventoryTransferRoutingModule,
      PrimeNgModule
  ]
})
export class InventoryTransferModule { }
