import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {PurchaseRoutingModule} from './purchase-routing.module';
import {PurchaseComponent} from "./purchase.component";

import {RegisterPurchaseComponent} from './components/register-purchase/register-purchase.component';
import {RegisterItemComponent} from './components/register-item/register-item.component';
import {PurchaseService} from "../../service/purchase.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";


@NgModule({
  declarations: [
    PurchaseComponent,
    RegisterItemComponent,
    RegisterPurchaseComponent
],
  imports: [
    CommonModule,
    PurchaseRoutingModule,
      PrimeNgModule,
      ComponentsModule
  ],
    providers: [
        PurchaseService,
    ]
})
export class PurchaseModule { }
