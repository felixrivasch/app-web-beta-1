import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {SaleStationComponent} from "./sale-station.component";
import {AuthGuard} from "../../config/auth.guard";

const routes: Routes = [
    {path: '', component: SaleStationComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SaleStationRoutingModule { }
