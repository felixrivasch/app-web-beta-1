import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {AccessProfileRoutingModule} from './access-profile-routing.module';
import {AccessProfileComponent} from "./access-profile.component";

import {PanelModule} from "primeng/panel";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";
import {AccessProfileService} from "../../service/access-profile.service";
import {CompanyService} from "../../service/company.service";
import {ModuleAccessService} from "../../service/module-access.service";


@NgModule({
  declarations: [AccessProfileComponent],
    imports: [
        CommonModule,
        AccessProfileRoutingModule,
        PrimeNgModule,
        PanelModule,
        ComponentsModule
    ],
    providers: [
        AccessProfileService,
        CompanyService,
        ModuleAccessService
    ]
})
export class AccessProfileModule { }
