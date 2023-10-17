import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SaleComponent } from './sale.component';
import { AuthGuard } from 'src/app/config/auth.guard';
import { RegisterSaleComponent } from './components/register-sale/register-sale.component';
import { RegisterItemComponent } from './components/register-item/register-item.component';

const routes: Routes = [
    { 
        path: '', component: SaleComponent, canActivate: [AuthGuard],
        children: [
            { path: 'register-sale', component: RegisterSaleComponent },
            { path: 'register-item', component: RegisterItemComponent },
            { path: '', redirectTo: 'register-sale', pathMatch: 'full' }
        ]
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SaleRoutingModule { }
