import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {PaymentTypeComponent} from "./payment-type.component";
import {AuthGuard} from "../../config/auth.guard";

const routes: Routes = [
    {path: '', component: PaymentTypeComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentTypeRoutingModule { }
