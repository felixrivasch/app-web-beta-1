import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {CustomerRoutingModule} from './customer-routing.module';
import {CustomerComponent} from "./customer.component";
import {CustomerService} from "../../service/customer.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";
import {DocumentTypeService} from "../../service/document-type.service";
import {UbigeeService} from "../../service/ubigee.service";
import { CustomerRegisterComponent } from './customer-register/customer-register.component';


@NgModule({
  declarations: [CustomerComponent],
  imports: [
    CustomerRegisterComponent,
    CommonModule,
    CustomerRoutingModule,
    PrimeNgModule,
    ComponentsModule,
  ],
    providers: [
        CustomerService,
        DocumentTypeService,
        UbigeeService
    ]
})
export class CustomerModule { }
