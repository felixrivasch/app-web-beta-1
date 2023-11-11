import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AccountRoutingModule } from './account-routing.module';
import { AccountComponent } from './account.component';
import { AccountProfileComponent } from './components/account-profile/account-profile.component';
import { AccountSettingComponent } from './components/account-setting/account-setting.component';
import { PrimeNgModule } from '../shared/primeng.module';
import { ListboxModule } from 'primeng/listbox';
// import { ProfileComponent } from './components/account-setting/profile/profile.component';
// import { PasswordComponent } from './components/account-setting/password/password.component';
import { PasswordSettingComponent } from './components/password-setting/password-setting.component';
import { PersonSettingComponent } from './components/person-setting/person-setting.component';
import { DocumentTypeService } from 'src/app/service/document-type.service';
import { UbigeeService } from 'src/app/service/ubigee.service';
import { PersonService } from 'src/app/service/person.service';
import { UserService } from 'src/app/service/user.service';

@NgModule({
  declarations: [
    AccountComponent,
    AccountProfileComponent,
    AccountSettingComponent,
    // ProfileComponent,
    // PasswordComponent,
    PasswordSettingComponent,
    PersonSettingComponent,
  ],
  imports: [
    CommonModule,
    AccountRoutingModule,
    PrimeNgModule,
    ListboxModule,
  ],
  providers: [
    DocumentTypeService,
    UbigeeService,
    UserService,
    PersonService,
  ]
})
export class AccountModule { }
