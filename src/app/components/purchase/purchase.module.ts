import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PurchaseRoutingModule } from './purchase-routing.module';
import {PurchaseComponent} from "./purchase.component";
import {SharedModule} from "../utilities/shared/shared.module";
import {ComponentsModule} from "../shared/components/components.module";
import { RegisterPurchaseComponent } from './components/register-purchase/register-purchase.component';
import { RegisterItemComponent } from './components/register-item/register-item.component';


@NgModule({
  declarations: [
    PurchaseComponent,
    RegisterItemComponent,
    RegisterPurchaseComponent
],
  imports: [
    CommonModule,
    PurchaseRoutingModule,
      SharedModule,
      ComponentsModule
  ]
})
export class PurchaseModule { }
