import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AccountsReceivableRoutingModule } from './accounts-receivable-routing.module';
import { AccountsReceivableComponent } from './accounts-receivable.component';
import {SharedModule} from "../utilities/shared/shared.module";


@NgModule({
  declarations: [
    AccountsReceivableComponent
  ],
  imports: [
    CommonModule,
    AccountsReceivableRoutingModule,
      SharedModule
  ]
})
export class AccountsReceivableModule { }
