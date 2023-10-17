import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {AccessProfileRoutingModule} from './access-profile-routing.module';
import {AccessProfileComponent} from "./access-profile.component";

import {PanelModule} from "primeng/panel";
import {ProfileService} from "../../service/profile.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";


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
        ProfileService,
    ]
})
export class AccessProfileModule { }
