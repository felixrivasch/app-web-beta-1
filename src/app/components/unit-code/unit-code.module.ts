import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {UnitCodeRoutingModule} from './unit-code-routing.module';
import {UnitCodeComponent} from "./unit-code.component";

import {UnitCodeService} from "../../service/unit-code.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";


@NgModule({
  declarations: [UnitCodeComponent],
  imports: [
    CommonModule,
    UnitCodeRoutingModule,
      PrimeNgModule,
    ComponentsModule
  ],
    providers: [
        UnitCodeService,
    ]
})
export class UnitCodeModule { }
