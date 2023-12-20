import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {SaleRoutingModule} from './sale-routing.module';
import {SaleComponent} from './sale.component';
import {SaleService} from "../../service/sale.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {VoucherTypeService} from "../../service/voucher-type.service";
import {ProductService} from "../../service/product.service";
import {SucursalService} from "../../service/sucursal.service";
import {SaleStationService} from "../../service/sale-station.service";
import {ParameterService} from "../../service/parameter.service";
import {CustomerService} from "../../service/customer.service";
import {RegisterSaleComponent} from "./components/register-sale/register-sale.component";
import {RegisterItemComponent} from "./components/register-item/register-item.component";
import {VoucherConfigurationService} from "../../service/voucher-configuration.service";
import { CustomerRegisterComponent } from '../customer/customer-register/customer-register.component';
import { ComponentsModule } from 'src/app/shared/components/components.module';




@NgModule({
    declarations: [
        SaleComponent,
        RegisterSaleComponent,
        RegisterItemComponent,
    ],
    imports: [
        CommonModule,
        SaleRoutingModule,
        PrimeNgModule,
        CustomerRegisterComponent,
        ComponentsModule,
    ],
    providers: [
        SaleService,
        VoucherTypeService,
        ProductService,
        CustomerService,
        SucursalService,
        SaleStationService,
        ParameterService,
        VoucherConfigurationService
    ]
})
export class SaleModule { }
