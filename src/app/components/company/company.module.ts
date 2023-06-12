import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CompanyRoutingModule } from './company-routing.module';
import {CompanyComponent} from "./company.component";
import {SharedModule} from "../utilities/shared/shared.module";
import {PanelModule} from "primeng/panel";


@NgModule({
  declarations: [CompanyComponent],
    imports: [
        CommonModule,
        CompanyRoutingModule,
        SharedModule,
        PanelModule
    ]
})
export class CompanyModule { }
