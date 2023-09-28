import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SaleStationRoutingModule } from './sale-station-routing.module';
import {SaleStationComponent} from "./sale-station.component";
import {SharedModule} from "../utilities/shared/shared.module";
import { ComponentsModule } from '../shared/components/components.module';


@NgModule({
  declarations: [SaleStationComponent],
  imports: [
        CommonModule,
        SaleStationRoutingModule,
        SharedModule,
        ComponentsModule
  ]
})
export class SaleStationModule { }
