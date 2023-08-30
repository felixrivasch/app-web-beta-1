import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {InventoryAdjusmentComponent} from "./inventory-adjusment.component";
import {AuthGuard} from "../../config/auth.guard";

const routes: Routes = [
    {path: '', component: InventoryAdjusmentComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InventoryAdjusmentRoutingModule { }
