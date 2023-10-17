import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {UnitCodeComponent} from "./unit-code.component";
import {AuthGuard} from "../../config/auth.guard";

const routes: Routes = [
    {path: '', component: UnitCodeComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UnitCodeRoutingModule { }
