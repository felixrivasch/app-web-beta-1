import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {SucursalRoutingModule} from './sucursal-routing.module';
import {SucursalComponent} from "./sucursal.component";

import {SucursalService} from "../../service/sucursal.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";


@NgModule({
  declarations: [SucursalComponent],
  imports: [
    CommonModule,
    SucursalRoutingModule,
      PrimeNgModule,
    ComponentsModule
  ],
    providers: [
        SucursalService,
    ]
})
export class SucursalModule { }
