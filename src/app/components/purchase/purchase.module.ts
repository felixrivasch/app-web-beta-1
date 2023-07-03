import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PurchaseRoutingModule } from './purchase-routing.module';
import {PurchaseComponent} from "./purchase.component";
import {SharedModule} from "../utilities/shared/shared.module";
import {ComponentsModule} from "../shared/components/components.module";


@NgModule({
  declarations: [PurchaseComponent],
  imports: [
    CommonModule,
    PurchaseRoutingModule,
      SharedModule,
      ComponentsModule
  ]
})
export class PurchaseModule { }
