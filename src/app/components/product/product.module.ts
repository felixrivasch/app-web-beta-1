import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {ProductRoutingModule} from './product-routing.module';
import {ProductComponent} from "./product.component";
import {SharedModule} from "../utilities/shared/shared.module";
import {ComponentsModule} from "../shared/components/components.module";


@NgModule({
  declarations: [ProductComponent],
    imports: [
        CommonModule,
        ProductRoutingModule,
        SharedModule,
        ComponentsModule,

    ]
})
export class ProductModule { }
