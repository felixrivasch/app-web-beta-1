import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {InventoryTransferComponent} from "./inventory-transfer.component";
import {AuthGuard} from "../../config/auth.guard";

const routes: Routes = [
    {path: '', component: InventoryTransferComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InventoryTransferRoutingModule { }
