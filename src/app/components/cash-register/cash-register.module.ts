import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CashRegisterRoutingModule } from './cash-register-routing.module';
import { CashRegisterComponent } from './cash-register.component';
import { SharedModule } from '../utilities/shared/shared.module';


@NgModule({
  declarations: [
    CashRegisterComponent,
  ],
  imports: [
    CommonModule,
    CashRegisterRoutingModule,
    SharedModule
  ]
})
export class CashRegisterModule { }
