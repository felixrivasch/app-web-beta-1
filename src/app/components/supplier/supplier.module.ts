import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {SupplierRoutingModule} from './supplier-routing.module';
import {SupplierComponent} from "./supplier.component";

import {SupplierService} from "../../service/supplier.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";
import {DocumentTypeService} from "../../service/document-type.service";
import {UbigeeService} from "../../service/ubigee.service";


@NgModule({
  declarations: [SupplierComponent],
    imports: [
        CommonModule,
        SupplierRoutingModule,
        PrimeNgModule,
        ComponentsModule
    ],
    providers: [
        SupplierService,
        DocumentTypeService,
        UbigeeService
    ]
})
export class SupplierModule { }
