import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {ProductRoutingModule} from './product-routing.module';
import {ProductComponent} from "./product.component";
import {ProductService} from "../../service/product.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";
import {CategoryService} from "../../service/category.service";
import {BrandService} from "../../service/brand.service";
import {ParameterService} from "../../service/parameter.service";
import {UnitCodeService} from "../../service/unit-code.service";


@NgModule({
  declarations: [ProductComponent],
    imports: [
        CommonModule,
        ProductRoutingModule,
        PrimeNgModule,
        ComponentsModule,

    ],
    providers: [
        ProductService,
        CategoryService,
        BrandService,
        ParameterService,
        UnitCodeService
    ]
})
export class ProductModule { }
