import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SupplierRoutingModule } from './supplier-routing.module';
import {SupplierComponent} from "./supplier.component";
import {SharedModule} from "../utilities/shared/shared.module";
import { ComponentsModule } from '../shared/components/components.module';


@NgModule({
  declarations: [SupplierComponent],
    imports: [
        CommonModule,
        SupplierRoutingModule,
        SharedModule,
        ComponentsModule
    ]
})
export class SupplierModule { }
