import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {InventoryRoutingModule} from './inventory-routing.module';
import {InventoryComponent} from "./inventory.component";

import {InventoryService} from "../../service/inventory.service";
import {PrimeNgModule} from "../shared/primeng.module";
import { ProductService } from 'src/app/service/product.service';
import { ComponentsModule } from 'src/app/shared/components/components.module';


@NgModule({
  declarations: [InventoryComponent],
  imports: [
    CommonModule,
    InventoryRoutingModule,
        PrimeNgModule,
        ComponentsModule,
  ],
    providers: [
        InventoryService,
        ProductService,
    ]
})
export class InventoryModule { }
