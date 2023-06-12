import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {AccessProfileComponent} from "./access-profile.component";
import {AuthGuard} from "../../config/auth.guard";

const routes: Routes = [
    {path:'', component:AccessProfileComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccessProfileRoutingModule { }
