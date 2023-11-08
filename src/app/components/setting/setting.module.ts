import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SettingRoutingModule } from './setting-routing.module';
import { SettingComponent } from './setting.component';
import { PrimeNgModule } from '../shared/primeng.module';
import { DataViewModule } from 'primeng/dataview';
import { SucursalService } from 'src/app/service/sucursal.service';
import { RatingModule } from 'primeng/rating';


@NgModule({
  declarations: [
    SettingComponent
  ],
  imports: [
    CommonModule,
    SettingRoutingModule,
    PrimeNgModule,
    DataViewModule,
    RatingModule,
  ],
  providers: [
    SucursalService,
  ]
})
export class SettingModule { }
