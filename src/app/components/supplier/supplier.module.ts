import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SupplierRoutingModule } from './supplier-routing.module';
import {SupplierComponent} from "./supplier.component";
import {SharedModule} from "../utilities/shared/shared.module";


@NgModule({
  declarations: [SupplierComponent],
    imports: [
        CommonModule,
        SupplierRoutingModule,
        SharedModule,
    ]
})
export class SupplierModule { }
