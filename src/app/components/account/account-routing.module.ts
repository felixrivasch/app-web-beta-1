import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountComponent } from './account.component';
import { Profile } from 'src/app/model/profile.model';
import { PersonSettingComponent } from './components/person-setting/person-setting.component';
import { PasswordSettingComponent } from './components/password-setting/password-setting.component';

const routes: Routes = [
    { 
        path: '', component: AccountComponent,
        children: [
            { path: 'person-setting', component: PersonSettingComponent },
            { path: 'password-setting', component: PasswordSettingComponent },
            { path: '', redirectTo: 'person-setting', pathMatch: 'full' },
        ]
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountRoutingModule { }
