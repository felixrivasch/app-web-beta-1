import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AccountRoutingModule } from './account-routing.module';
import { AccountComponent } from './account.component';
import { AccountProfileComponent } from './components/account-profile/account-profile.component';
import { AccountSettingComponent } from './components/account-setting/account-setting.component';
import { PrimeNgModule } from '../shared/primeng.module';


@NgModule({
  declarations: [
    AccountComponent,
    AccountProfileComponent,
    AccountSettingComponent
  ],
  imports: [
    CommonModule,
    AccountRoutingModule,
    PrimeNgModule,
  ]
})
export class AccountModule { }
