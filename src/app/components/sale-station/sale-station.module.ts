import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {SaleStationRoutingModule} from './sale-station-routing.module';
import {SaleStationComponent} from "./sale-station.component";

import {SaleStationService} from "../../service/sale-station.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";


@NgModule({
  declarations: [SaleStationComponent],
  imports: [
        CommonModule,
        SaleStationRoutingModule,
      PrimeNgModule,
        ComponentsModule
  ],
    providers: [
        SaleStationService,
    ]
})
export class SaleStationModule { }
