import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SucursalRoutingModule } from './sucursal-routing.module';
import {SucursalComponent} from "./sucursal.component";
import {SharedModule} from "../utilities/shared/shared.module";
import { ComponentsModule } from '../shared/components/components.module';


@NgModule({
  declarations: [SucursalComponent],
  imports: [
    CommonModule,
    SucursalRoutingModule,
    SharedModule,
    ComponentsModule
  ]
})
export class SucursalModule { }
