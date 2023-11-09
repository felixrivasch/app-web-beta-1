import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AccountRoutingModule } from './account-routing.module';
import { AccountComponent } from './account.component';
import { AccountProfileComponent } from './components/account-profile/account-profile.component';
import { AccountSettingComponent } from './components/account-setting/account-setting.component';
import { PrimeNgModule } from '../shared/primeng.module';
import { ListboxModule } from 'primeng/listbox';
import { ProfileComponent } from './components/account-setting/profile/profile.component';


@NgModule({
  declarations: [
    AccountComponent,
    AccountProfileComponent,
    AccountSettingComponent,
    ProfileComponent
  ],
  imports: [
    CommonModule,
    AccountRoutingModule,
    PrimeNgModule,
    ListboxModule,
  ]
})
export class AccountModule { }
