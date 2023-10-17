import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {CustomerRoutingModule} from './customer-routing.module';
import {CustomerComponent} from "./customer.component";
import {CustomerService} from "../../service/customer.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";


@NgModule({
  declarations: [CustomerComponent],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    PrimeNgModule,
    ComponentsModule,
  ],
    providers: [
        CustomerService,
    ]
})
export class CustomerModule { }
