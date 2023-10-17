import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {SucursalComponent} from "./sucursal.component";
import {AuthGuard} from "../../config/auth.guard";

const routes: Routes = [
    {path: '', component: SucursalComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SucursalRoutingModule { }
