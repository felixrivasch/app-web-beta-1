import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {PurchaseComponent} from "./purchase.component";
import {AuthGuard} from "../../config/auth.guard";
import { ShowPurchaseComponent } from './components/show-purchase/show-purchase.component';
import { RegisterPurchaseComponent } from './components/register-purchase/register-purchase.component';

const routes: Routes = [
    {
        path: '', component: PurchaseComponent, canActivate: [AuthGuard],
        children: [
            { path: 'show-purchase', component: ShowPurchaseComponent },
            { path: 'register-purchase', component: RegisterPurchaseComponent },
        ]
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PurchaseRoutingModule { }
