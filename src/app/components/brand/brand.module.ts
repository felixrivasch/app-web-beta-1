import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BrandRoutingModule } from './brand-routing.module';
import {BrandComponent} from "./brand.component";
import {SharedModule} from "../utilities/shared/shared.module";
import { ComponentsModule } from '../shared/components/components.module';


@NgModule({
  declarations: [BrandComponent],
  imports: [
    CommonModule,
    BrandRoutingModule,
    SharedModule,
    ComponentsModule
  ]
})
export class BrandModule { }
