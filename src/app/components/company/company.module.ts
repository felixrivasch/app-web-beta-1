import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CompanyRoutingModule } from './company-routing.module';
import {CompanyComponent} from "./company.component";
import {SharedModule} from "../utilities/shared/shared.module";
import {PanelModule} from "primeng/panel";
import {FieldsetModule} from 'primeng/fieldset';
import {CalendarModule} from 'primeng/calendar';

@NgModule({
  declarations: [CompanyComponent],
    imports: [
        CommonModule,
        CompanyRoutingModule,
        SharedModule,
        PanelModule,
        FieldsetModule,
        CalendarModule
    ]
})
export class CompanyModule { }
