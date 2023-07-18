import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UnitCodeRoutingModule } from './unit-code-routing.module';
import {UnitCodeComponent} from "./unit-code.component";
import {SharedModule} from "../utilities/shared/shared.module";


@NgModule({
  declarations: [UnitCodeComponent],
  imports: [
    CommonModule,
    UnitCodeRoutingModule,
      SharedModule
  ]
})
export class UnitCodeModule { }
