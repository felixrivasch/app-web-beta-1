import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AccessProfileRoutingModule } from './access-profile-routing.module';
import {AccessProfileComponent} from "./access-profile.component";
import {SharedModule} from "../utilities/shared/shared.module";
import {PanelModule} from "primeng/panel";
import { ComponentsModule } from '../shared/components/components.module';


@NgModule({
  declarations: [AccessProfileComponent],
    imports: [
        CommonModule,
        AccessProfileRoutingModule,
        SharedModule,
        PanelModule,
        ComponentsModule
    ]
})
export class AccessProfileModule { }
