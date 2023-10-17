import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {CompanyRoutingModule} from './company-routing.module';
import {CompanyComponent} from "./company.component";
import {PanelModule} from "primeng/panel";
import {FieldsetModule} from 'primeng/fieldset';
import {CalendarModule} from 'primeng/calendar';
import {InputNumberModule} from 'primeng/inputnumber';

import {CompanyService} from "../../service/company.service";
import {PrimeNgModule} from "../shared/primeng.module";
import {ComponentsModule} from "../../shared/components/components.module";
import {CommercialItemService} from "../../service/commercial-item.service";
import {UbigeeService} from "../../service/ubigee.service";
import {ModuleAccessService} from "../../service/module-access.service";

@NgModule({
  declarations: [CompanyComponent],
    imports: [
        CommonModule,
        CompanyRoutingModule,
        PrimeNgModule,
        PanelModule,
        FieldsetModule,
        CalendarModule,
        InputNumberModule,
        ComponentsModule
    ],
    providers: [
        CompanyService,
        CommercialItemService,
        UbigeeService,
        ModuleAccessService
    ]
})
export class CompanyModule { }
