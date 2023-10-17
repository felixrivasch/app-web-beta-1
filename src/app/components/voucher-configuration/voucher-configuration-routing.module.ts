import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {VoucherConfigurationComponent} from "./voucher-configuration.component";
import {AuthGuard} from "../../config/auth.guard";

const routes: Routes = [
    {path: '', component: VoucherConfigurationComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VoucherConfigurationRoutingModule { }
