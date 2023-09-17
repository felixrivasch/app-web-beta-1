import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SaleRoutingModule } from './sale-routing.module';
import { SaleComponent } from './sale.component';
import { RegisterSaleComponent } from './components/register-sale/register-sale.component';
import { RegisterItemComponent } from './components/register-item/register-item.component';
import { SharedModule } from '../utilities/shared/shared.module';


@NgModule({
    declarations: [
        SaleComponent,
        RegisterSaleComponent,
        RegisterItemComponent,
    ],
    imports: [
        CommonModule,
        SaleRoutingModule,
        SharedModule
    ]
})
export class SaleModule { }
