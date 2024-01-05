import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SaleComponent } from './sale.component';
import { AuthGuard } from 'src/app/config/auth.guard';
import { ShowSaleComponent } from './components/show-sale/show-sale.component';
import { RegisterSaleComponent } from './components/register-sale/register-sale.component';

const routes: Routes = [
    { 
        path: '', component: SaleComponent, canActivate: [AuthGuard],
        children: [
            { path: 'show-sale', component: ShowSaleComponent },
            { path: 'register-sale', component: RegisterSaleComponent },
        ]
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SaleRoutingModule { }
