import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {PurchaseComponent} from "./purchase.component";
import {AuthGuard} from "../../config/auth.guard";
import { RegisterPurchaseComponent } from './components/register-purchase/register-purchase.component';
import { RegisterItemComponent } from './components/register-item/register-item.component';

const routes: Routes = [
    {
        path: '', component: PurchaseComponent, canActivate: [AuthGuard],
        children: [
            { path: 'register-purchase', component: RegisterPurchaseComponent },
            { path: 'register-item', component: RegisterItemComponent },
            { path: '', redirectTo: 'register-purchase', pathMatch: 'full' }
        ]
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PurchaseRoutingModule { }
