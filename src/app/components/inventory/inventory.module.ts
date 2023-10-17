import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {InventoryRoutingModule} from './inventory-routing.module';
import {InventoryComponent} from "./inventory.component";

import {InventoryService} from "../../service/inventory.service";
import {PrimeNgModule} from "../shared/primeng.module";


@NgModule({
  declarations: [InventoryComponent],
  imports: [
    CommonModule,
    InventoryRoutingModule,
      PrimeNgModule
  ],
    providers: [
        InventoryService,
    ]
})
export class InventoryModule { }
