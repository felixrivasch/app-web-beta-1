import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {SaleComponent} from "./sale.component";
import {AuthGuard} from "../../config/auth.guard";

const routes: Routes = [
    {path: '', component: SaleComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SaleRoutingModule { }
